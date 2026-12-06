const {execSync,spawn}=require('child_process');const {chromium}=require(execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.goto('file://'+__dirname+'/render.html');await p.waitForFunction(()=>[...document.images].length===0||true);await p.waitForTimeout(1500);
const N=await p.evaluate(()=>TOTAL_FRAMES);console.log('frames',N);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','png','-i','-','-vf','noise=alls=4:allf=t,format=yuv420p','-c:v','libx264','-preset','slow','-crf','30','-movflags','+faststart',require('path').resolve(__dirname, '../../assets/video/hero.mp4')]);
const c=await p.$('#c');
for(let f=0;f<N;f++){await p.evaluate(f=>renderFrame(f),f);const buf=await c.screenshot({type:'png'});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done');})();
