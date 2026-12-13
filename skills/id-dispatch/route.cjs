const flow=['id-knowledge-loader','id-innovation','id-concept','id-form-composition','id-originality','id-detail-refinement','id-image-cmf','id-originality','id-detail-refinement','id-review']
const routes={create:['id-brief','id-users','id-competitors',...flow],compare:['id-benchmark',...flow,'id-benchmark'],refine:[...flow.slice(3),'id-hill-climbing'],feedback:['id-review','id-aesthetic-memory','id-retro']}
module.exports=routes
if(require.main===module){let a=routes[process.argv[2]];if(!Array.isArray(a))throw Error('unknown');console.log(a.join(' → '))}