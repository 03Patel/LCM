const numAEl = document.getElementById('numA');
const numBEl = document.getElementById('numB');
const stepA = document.getElementById('stepA');
const stepB = document.getElementById('stepB');
const stepMapping = document.getElementById('stepMapping');
const stepLCM = document.getElementById('stepLCM');

// Helper: prime factors
function primeFactors(n){
  const factors = {};
  let d = 2;
  while(n > 1){
    while(n % d === 0){ factors[d] = (factors[d]||0)+1; n /= d; }
    d++;
    if(d*d > n && n>1){ factors[n] = (factors[n]||0)+1; break; }
  }
  return factors;
}


function lcmFromFactors(fA,fB){
  const allPrimes = new Set([...Object.keys(fA), ...Object.keys(fB)]);
  let res = 1;
  allPrimes.forEach(p=>{
    const pow = Math.max(fA[p]||0, fB[p]||0);
    res *= Math.pow(p,pow);
  });
  return res;
}


function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }


let current = {};
function generateNumbers(){
  const a = randInt(2,20);
  const b = randInt(2,20);

  const fA = primeFactors(a);
  const fB = primeFactors(b);
  const L = lcmFromFactors(fA,fB);

  current = {a,b,fA,fB,L};

  numAEl.textContent = a;
  numBEl.textContent = b;

  
  stepA.innerHTML = `<strong>Number A factors:</strong> <span class="clickable" id="factorA">Click to reveal</span>`;
  stepB.innerHTML = `<strong>Number B factors:</strong> <span class="clickable" id="factorB">Click to reveal</span>`;
  stepMapping.innerHTML = `<strong>LCM Mapping:</strong> (reveal all factors first)`;
  stepLCM.innerHTML = `<input id="userLCM" type="number" placeholder="Enter LCM" style="width:80px"/> 
                       <button id="checkLCM" class="btn soft">Check</button>`;

  let revealedA = [];
  let revealedB = [];
function updateMapping() {
  const countA = {};
  revealedA.forEach(n => countA[n] = (countA[n] || 0) + 1);

  const countB = {};
  revealedB.forEach(n => countB[n] = (countB[n] || 0) + 1);

  const parts = [];

  // Go through all unique factors
  Array.from(new Set([...revealedA, ...revealedB])).forEach(n => {
    const pow = Math.max(countA[n] || 0, countB[n] || 0);
    const commonCount = Math.min(countA[n] || 0, countB[n] || 0); 

    for (let i = 0; i < pow; i++) {
      
      if (i < commonCount) parts.push(`<strong class="common">${n}</strong>`);
      else parts.push(n);
    }
  });

  stepMapping.innerHTML = `<strong>LCM Mapping:</strong> ${parts.join(' × ')}`;
}

// Click to reveal A factors
document.getElementById('factorA').onclick = () => {
  revealedA = [];
  for (let p in fA) {
    for (let i = 0; i < fA[p]; i++) revealedA.push(parseInt(p));
  }

  // Count factors in B
  const countB = {};
  revealedB.forEach(n => countB[n] = (countB[n] || 0) + 1);

  const used = {};
  stepA.innerHTML = `<strong>Number A factors:</strong> ${revealedA.map(n => {
    const commonCount = Math.min(revealedA.filter(x => x === n).length, countB[n] || 0);
    used[n] = used[n] || 0;
    const isCommon = used[n] < commonCount;
    if (isCommon) used[n]++;
    // Add 'common' class AND bold it for A
    return `<span class="factor${isCommon ? ' common' : ''}">${isCommon ? `<strong>${n}</strong>` : n}</span>`;
  }).join(' × ')}`;

  updateMapping();
};


// Click to reveal B factors
document.getElementById('factorB').onclick = () => {
  revealedB = [];
  for (let p in fB) {
    for (let i = 0; i < fB[p]; i++) revealedB.push(parseInt(p));
  }

  // Count factors in A
  const countA = {};
  revealedA.forEach(n => countA[n] = (countA[n] || 0) + 1);

  const used = {};
  stepB.innerHTML = `<strong>Number B factors:</strong> ${revealedB.map(n => {
    const commonCount = Math.min(revealedB.filter(x => x === n).length, countA[n] || 0);
    used[n] = used[n] || 0;
    const isCommon = used[n] < commonCount;
    if (isCommon) used[n]++;
    return `<span class="factor${isCommon ? ' common' : ''}">${isCommon ? `<strong>${n}</strong>` : n}</span>`;
  }).join(' × ')}`;

  updateMapping();
};



  // Check LCM
  document.getElementById('checkLCM').onclick = () => {
    const userVal = parseInt(document.getElementById('userLCM').value);
    if(userVal === L){
      stepLCM.innerHTML = `<strong>✅ Correct! LCM = ${L}</strong>`;
    } else {
      stepLCM.innerHTML = `<strong>❌ Wrong! LCM should be ${L}</strong>`;
    }
  };
}
const nextBtn = document.getElementById('nextBtn');
let level = 1; 


nextBtn.addEventListener('click', () => {
  level++;
  generateNumbers(); 
});

generateNumbers();
