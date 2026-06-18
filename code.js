function formatNumber(n){
	return n.toLocaleString(undefined,{maximumFractionDigits:2});
}

const interest = document.getElementById('interest');
const amount = document.getElementById('amount');
const duration = document.getElementById('duration');

const interestVal = document.getElementById('interestVal');
const amountVal = document.getElementById('amountVal');
const durationVal = document.getElementById('durationVal');

const calcBtn = document.getElementById('calcBtn');
const finalBtn = document.getElementById('finalBtn');
const calcOutput = document.getElementById('calcOutput');
const finalOutput = document.getElementById('finalOutput');

function updateDisplays(){
	interestVal.textContent = parseFloat(interest.value).toFixed(1) + '%';
	amountVal.textContent = formatNumber(Number(amount.value));
	durationVal.textContent = duration.value;
}

function computeCompound(P, rPercent, nYears){
	const r = rPercent/100;
	const A = P * Math.pow(1 + r, nYears);
	const interestTotal = A - P;
	return {maturity: A, interest: interestTotal};
}

interest.addEventListener('input', updateDisplays);
amount.addEventListener('input', updateDisplays);
duration.addEventListener('input', updateDisplays);

calcBtn.addEventListener('click', ()=>{
	const P = Number(amount.value);
	const r = Number(interest.value);
	const n = Number(duration.value);
	const {maturity, interest:interestTotal} = computeCompound(P,r,n);
	calcOutput.innerHTML = `Principal: ${formatNumber(P)}<br/>Rate: ${r}% p.a.<br/>Duration: ${n} years<br/>Total Interest: ${formatNumber(interestTotal)}`;
});

finalBtn.addEventListener('click', ()=>{
	const P = Number(amount.value);
	const r = Number(interest.value);
	const n = Number(duration.value);
	const {maturity} = computeCompound(P,r,n);
	finalOutput.innerHTML = `Maturity Amount: ${formatNumber(maturity)}`;
});

// initialize
updateDisplays();

