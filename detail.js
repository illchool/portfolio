if(location.hostname==='127.0.0.1'){
  location.replace(`${location.protocol}//localhost:${location.port}${location.pathname}${location.search}${location.hash}`);
}
