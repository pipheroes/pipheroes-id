---
title: "Kalkulator Pip"
layout: "page"
source_url: "/p/kalkulator-pip.html"
published: "2026-07-04T05:05:39.514Z"
updated: "2026-07-04T05:06:59.348Z"
categories: []
---

<style>
.pip-calculator{
max-width:500px;
margin:20px auto;
padding:20px;
background:#fff;
border:1px solid #ddd;
border-radius:12px;
font-family:Arial,sans-serif;
box-shadow:0 2px 8px rgba(0,0,0,.08);
}

.pip-calculator h2{
margin:0 0 20px;
text-align:center;
}

.pip-calculator label{
display:block;
margin:15px 0 6px;
font-weight:bold;
}

.pip-calculator select,
.pip-calculator input{
width:100%;
padding:10px;
border:1px solid #ccc;
border-radius:6px;
font-size:15px;
box-sizing:border-box;
}

.pip-calculator button{
width:100%;
margin-top:20px;
padding:12px;
border:none;
border-radius:6px;
background:#0d6efd;
color:#fff;
font-size:16px;
cursor:pointer;
}

.pip-calculator button:hover{
background:#0b5ed7;
}

.result{
margin-top:20px;
padding:15px;
background:#f8f9fa;
border-radius:8px;
text-align:center;
}

.result span{
font-size:32px;
font-weight:bold;
color:#0d6efd;
}

.note{
margin-top:15px;
font-size:14px;
color:#555;
line-height:1.6;
}
</style>

<div class="pip-calculator">

<h2>Kalkulator Pip</h2>

<label>Pair</label>
<select id="pair" onchange="ubahContoh()">
<option>EUR/USD</option>
<option>GBP/USD</option>
<option>AUD/USD</option>
<option>NZD/USD</option>
<option>USD/CAD</option>
<option>USD/CHF</option>
<option>EUR/JPY</option>
<option>GBP/JPY</option>
<option>USD/JPY</option>
<option>XAU/USD (Gold)</option>
<option>BTC/USD</option>
</select>

<label>Harga Awal</label>
<input type="number" id="open" step="0.00001" placeholder="1.10000">

<label>Harga Akhir</label>
<input type="number" id="close" step="0.00001" placeholder="1.10250">

<button onclick="hitungPip()">Hitung Pip</button>

<div class="result">

<p>Total Pergerakan</p>

<span id="hasil">0 Pip</span>

</div>

<div class="note">
Kalkulator ini hanya menghitung jumlah pergerakan harga dalam satuan <b>pip</b>. Nilai positif atau negatif tidak menunjukkan profit maupun loss karena hal tersebut bergantung pada posisi Buy atau Sell.
</div>

</div>

<script>
function ubahContoh(){

let pair=document.getElementById("pair").value;

let open=document.getElementById("open");
let close=document.getElementById("close");

if(pair.includes("JPY")){
open.placeholder="145.250";
close.placeholder="145.800";
}

else if(pair.includes("XAU")){
open.placeholder="3350.50";
close.placeholder="3365.80";
}

else if(pair.includes("BTC")){
open.placeholder="108500";
close.placeholder="109250";
}

else{
open.placeholder="1.10000";
close.placeholder="1.10250";
}

}

function hitungPip(){

let pair=document.getElementById("pair").value;

let open=parseFloat(document.getElementById("open").value);

let close=parseFloat(document.getElementById("close").value);

if(isNaN(open)||isNaN(close)){
alert("Silakan masukkan harga awal dan harga akhir.");
return;
}

let pipSize=0.0001;

if(pair.includes("JPY")){
pipSize=0.01;
}

if(pair.includes("XAU")){
pipSize=0.1;
}

if(pair.includes("BTC")){
pipSize=1;
}

let pip=Math.abs((close-open)/pipSize);

document.getElementById("hasil").innerHTML=pip.toFixed(1)+" Pip";

}

ubahContoh();
</script>
