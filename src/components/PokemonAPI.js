export function createConnection(serverUrl, Id) {
  // A real implementation would actually connect to the server
  return {
    fetched() {
      console.log('✅ Successfully fetched "' + Id + '" from ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Couldnt fetch  "' + Id + '" from ' + serverUrl);
    }
  };
}
