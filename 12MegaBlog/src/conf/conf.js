const conf={
   appwriterUrl:String(import.meta.env.VITE_APPWRITER_URL),
   appWriterProjectId:String(import.meta.env.VITE_APPWRITER_PROJECT_ID),
   appwriterDatabaseID:String(import.meta.env.VITE_APPWRITER_DATABASE),
   appWriterCollectionId:String(import.meta.env.VITE_APPWRITER_COLLECTION_ID),
   appWriterBucketId:String(import.meta.env.VITE_APPWRITER_BUCKET_ID)
}
export default conf;