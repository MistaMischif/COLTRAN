// Names stay unchanged. Existing destination files require explicit approval.
export async function writeOutputs(directory, assets, approveOverwrite) {
  const existing=[];
  for(const asset of assets){
    try{await directory.getFileHandle(asset.name);existing.push(asset.name);}
    catch(error){if(error.name!=='NotFoundError')throw error;}
  }
  if(existing.length && !await approveOverwrite(existing))return {cancelled:true,written:[]};
  const written=[];
  try{
    for(const asset of assets){
      const handle=await directory.getFileHandle(asset.name,{create:true});
      const stream=await handle.createWritable();
      try{await stream.write(asset.output);await stream.close();}
      catch(error){try{await stream.abort();}catch{}throw error;}
      written.push(asset.name);
    }
  }catch(error){throw Error(`${written.length} of ${assets.length} files saved. ${error.message}`);}
  return {cancelled:false,written};
}
