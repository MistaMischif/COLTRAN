import {Contract,ContractFactory,keccak256,sha256,toUtf8Bytes} from './ethers.mjs';

export async function checkCollection(provider,address,artifact,termsHash){
 const code=await provider.getCode(address);
 let normalized=code.slice(2);
 for(const locations of Object.values(artifact.immutableReferences))for(const {start,length} of locations){
  normalized=normalized.slice(0,start*2)+'0'.repeat(length*2)+normalized.slice((start+length)*2);
 }
 if(code==='0x'||'0x'+normalized!==artifact.runtime)throw Error('This collection does not match the COLTRAN creator contract.');
 const contract=new Contract(address,artifact.abi,provider);
 if(await contract.termsHash()!==termsHash)throw Error('Collection publication terms differ from this version.');
 return contract;
}

export async function prepareMint(signer,artifact,termsHash,artHash,uri,address){
 let request;
 if(address){
  const contract=await checkCollection(signer.provider,address,artifact,termsHash);
  if((await contract.owner()).toLowerCase()!==(await signer.getAddress()).toLowerCase())throw Error('This wallet is not the collection owner.');
  request=await contract.connect(signer).mint.populateTransaction(artHash,uri,termsHash);
 }else{
  request=await new ContractFactory(artifact.abi,artifact.bytecode,signer).getDeployTransaction(termsHash,artHash,uri);
  if((request.data.length-2)/2>49152)throw Error('This PNG is too large to create a collection in one transaction. Use a smaller PNG for your first mint; conversion and download are unaffected.');
 }
 return {...request,value:0n};
}

export async function inspectMint(provider,artifact,config,op){
 if(op.chainId!==config.chainId)throw Error('Saved mint belongs to another network.');
 if(!op.hash)return {pending:true,message:'No transaction hash yet. Paste it from wallet activity to recover; do not submit again.'};
 const tx=await provider.getTransaction(op.hash),receipt=await provider.getTransactionReceipt(op.hash);
 if(!tx||!receipt)return {pending:true,message:'Transaction not confirmed yet. Check again; no transaction was resubmitted.'};
 if(tx.from.toLowerCase()!==op.account.toLowerCase()||tx.chainId!==BigInt(config.chainId)||tx.value!==0n||keccak256(tx.data)!==op.dataHash||(op.contract?tx.to?.toLowerCase()!==op.contract.toLowerCase():tx.to!==null))throw Error('Transaction does not match the saved mint.');
 if(receipt.status===0)return {failed:true,message:'Transaction reverted. No NFT was created; network gas may have been charged.'};
 const address=op.contract||receipt.contractAddress;
 if(!address)throw Error('Collection address missing from deployment receipt.');
 const c=await checkCollection(provider,address,artifact,sha256(toUtf8Bytes(config.terms)));
 const token=await c.claimToken(op.claim);
 if(token===0n||await c.artworkHash(token)!==op.artHash||await c.metadataHash(token)!==op.metaHash||sha256(toUtf8Bytes(await c.tokenURI(token)))!==op.metaHash)throw Error('NFT artwork or metadata verification failed.');
 const event=c.interface.getEvent('AssetMinted').topicHash;
 if(!receipt.logs.some(l=>{if(l.address.toLowerCase()!==address.toLowerCase()||l.topics[0]!==event)return false;const e=c.interface.parseLog(l);return e.args.claim===op.claim&&e.args.token===token&&e.args.creator.toLowerCase()===op.account.toLowerCase();}))throw Error('Mint event does not match the recovery record.');
 const confirmations=await receipt.confirmations();
 if(confirmations<config.confirmations)return {pending:true,message:`Included with ${confirmations}/${config.confirmations} confirmations. Check again shortly.`};
 return {receipt:{publisher:'COLTRAN Studios',website:'https://coltranstudios.com',chainId:config.chainId,contract:address,tokenId:token.toString(),creator:op.account,currentOwner:await c.ownerOf(token),artworkHash:op.artHash,metadataHash:op.metaHash,transactionHash:receipt.hash,blockHash:receipt.blockHash,confirmations}};
}
