(()=>{
 'use strict';
 fetch('/portfolio-manifest.json')
  .then(response=>{if(!response.ok)throw new Error('Portfolio manifest unavailable');return response.json()})
  .then(entries=>window.Project61.registerPortfolio(entries))
  .catch(error=>console.error('Portfolio content could not load:',error));
})();
