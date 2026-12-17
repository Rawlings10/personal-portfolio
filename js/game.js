(function(){
  var N=15,CELL=30,TICK=130,KEY='snakeArenaScores';
  var cv=document.getElementById('cv'),ctx=cv.getContext('2d');
  var $=function(id){return document.getElementById(id)};
  var snake,dir,nextDir,food,score,timer,state='idle',saved=false;
  var BEST_KEY='snakeArenaBest';

  // Highest score, kept even if the player does not save a name
  function loadBest(){
    try{return Number(localStorage.getItem(BEST_KEY))||0}catch(e){return 0}
  }
  function updateBest(){
    var best=Math.max(loadBest(),score);
    try{localStorage.setItem(BEST_KEY,best)}catch(e){}
    $('best').textContent=best;
  }

  function loadScores(){
    try{var s=JSON.parse(localStorage.getItem(KEY));return Array.isArray(s)?s:[]}catch(e){return []}
  }
  function storeScores(list){
    try{localStorage.setItem(KEY,JSON.stringify(list));return true}catch(e){return false}
  }
  function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
  function renderBoard(){
    var list=loadScores().sort(function(a,b){return b.score-a.score}).slice(0,10);
    if(!list.length){$('lb').innerHTML='<p class="empty">No scores yet. Be the first to play!</p>';return}
    $('lb').innerHTML='<table><thead><tr><th>#</th><th>Name</th><th>Score</th></tr></thead><tbody>'+
      list.map(function(r,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(r.name)+'</td><td>'+r.score+'</td></tr>'}).join('')+'</tbody></table>';
  }

  function reset(){
    snake=[{x:7,y:7},{x:6,y:7},{x:5,y:7}];
    dir={x:1,y:0};nextDir=dir;score=0;saved=false;
    placeFood();updateHud();draw();
  }
  function placeFood(){
    var free=[];
    for(var x=0;x<N;x++)for(var y=0;y<N;y++){
      if(!snake.some(function(s){return s.x===x&&s.y===y}))free.push({x:x,y:y});
    }
    food=free.length?free[Math.floor(Math.random()*free.length)]:null;
  }
  function updateHud(){$('score').textContent=score;$('len').textContent=snake.length;updateBest()}

  function start(){
    clearInterval(timer);reset();
    $('ready').classList.remove('show');$('over').classList.remove('show');
    state='running';$('startBtn').textContent='Restart';$('pauseBtn').disabled=false;$('pauseBtn').textContent='Pause';
    timer=setInterval(tick,TICK);
  }
  function pause(){
    if(state==='running'){clearInterval(timer);state='paused';$('pauseBtn').textContent='Resume'}
    else if(state==='paused'){state='running';$('pauseBtn').textContent='Pause';timer=setInterval(tick,TICK)}
  }
  function tick(){
    dir=nextDir;
    var h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
    if(h.x<0||h.y<0||h.x>=N||h.y>=N||snake.some(function(s){return s.x===h.x&&s.y===h.y})){return gameOver()}
    snake.unshift(h);
    if(food&&h.x===food.x&&h.y===food.y){score+=10;placeFood()}else snake.pop();
    updateHud();draw();
    if(!food)gameOver(true);
  }
  function gameOver(won){
    $('overTitle').textContent=won?'You Win!':'Game Over';
    $('startBtn').textContent='Start';
    clearInterval(timer);state='over';$('pauseBtn').disabled=true;
    $('finalScore').textContent=score;$('name').value='';$('err').textContent='';
    $('saveBtn').disabled=false;
    $('over').classList.add('show');draw();
  }

  function turn(k){
    var d={w:{x:0,y:-1},s:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0}}[k];
    if(!d||state!=='running')return;
    if(d.x===-dir.x&&d.y===-dir.y)return;
    nextDir=d;
  }
  document.addEventListener('keydown',function(e){
    if(e.target&&e.target.tagName==='INPUT')return;
    var k=e.key.toLowerCase();
    if(k.length===1&&'wasd'.indexOf(k)>-1){e.preventDefault();turn(k)}
  });
  document.querySelectorAll('.pad button').forEach(function(b){b.addEventListener('click',function(){turn(b.dataset.k)})});

  $('startBtn').addEventListener('click',start);
  $('pauseBtn').addEventListener('click',pause);
  $('againBtn').addEventListener('click',start);
  $('saveBtn').addEventListener('click',saveScore);
  $('name').addEventListener('keydown',function(e){if(e.key==='Enter')saveScore()});

  function saveScore(){
    if(saved)return;
    var name=$('name').value.trim();
    if(!/^[A-Za-z0-9_ ]{2,12}$/.test(name)){
      $('err').textContent='Enter a valid name: 2–12 letters, numbers, spaces or underscores.';
      return;
    }
    var list=loadScores();
    list.push({name:name,score:score,date:Date.now()});
    list.sort(function(a,b){return b.score-a.score});
    if(!storeScores(list.slice(0,50))){$('err').textContent='Could not save the score in this browser.';return}
    saved=true;$('saveBtn').disabled=true;
    $('over').classList.remove('show');
    renderBoard();
    $('lb').scrollIntoView({behavior:'smooth'});
  }

  function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
  function draw(){
    var a=css('--cell-a'),b=css('--cell-b');
    for(var x=0;x<N;x++)for(var y=0;y<N;y++){ctx.fillStyle=(x+y)%2?b:a;ctx.fillRect(x*CELL,y*CELL,CELL,CELL)}
    if(food){ctx.fillStyle=css('--food');ctx.beginPath();ctx.arc(food.x*CELL+CELL/2,food.y*CELL+CELL/2,CELL*.36,0,7);ctx.fill()}
    snake.forEach(function(s,i){
      ctx.fillStyle=i?css('--snake'):css('--head');
      ctx.fillRect(s.x*CELL+2,s.y*CELL+2,CELL-4,CELL-4);
    });
  }
  // Pause automatically when the player leaves the tab
  document.addEventListener('visibilitychange',function(){if(document.hidden&&state==='running')pause()});

  reset();renderBoard();
})();
