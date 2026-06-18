<%@ page language="java" contentType="text/html; charset=UTF-8"	pageEncoding="UTF-8"%>
<%@ page import="java.util.*"%>
<%@ page import="java.text.*"%>
<%@ page import="org.json.simple.*"%>
<%@ page import="org.json.simple.parser.JSONParser"%>

<!DOCTYPE html
  PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">

<head>

<meta charset="utf-8">
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script>
<script src="../../resources/jquery-barcode.js"></script>
<script async src="https://unpkg.com/es-module-shims@1.3.6/dist/es-module-shims.js"></script>
<link rel="shortcut icon" type="image/x-icon" href="../../../resources/img/icon.ico" />
<link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.0.13/css/all.css" integrity="sha384-DNOHZ68U8hZfKXOrtjWvjxusGo9WQnrNx2sqG0tfsghAvtVlRW3tvkXWZh58N9jp" crossorigin="anonymous">
<link rel="shortcut icon" type="image/x-icon" href="../resources/img/icon.ico" />
<script src="../../html.js"></script>
	<script src="https://cdn.jsdelivr.net/npm/three@0.141.0/build/three.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.141.0/examples/js/controls/OrbitControls.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/dat-gui/0.7.9/dat.gui.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/dat-gui/0.7.9/dat.gui.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.141.0/examples/js/renderers/CSS2DRenderer.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.141.0/examples/js/renderers/CSS3DRenderer.js"></script>
    <script async src="https://unpkg.com/es-module-shims@1.3.6/dist/es-module-shims.js"></script>
    
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR&family=Roboto:ital,wght@0,500;1,900&display=swap" rel="stylesheet">
  <style type="text/css">
.drawShow_win{
  width: 100%;
  height: 100%;
  background-color: :black;
}

#my-gui-container_win {
  position: absolute;
  top: 10px;
  left : 10px;
   z-index: 10;
}
.label {
  position: absolute;
  top: 0;
  left: 0;
  font-size: 25px;
  color: white;
  float:left;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 2px;
  border-radius: 4px;
}
  </style>
</head>
<%
String row = request.getParameter("row");
String col = request.getParameter("col");
String rackName = request.getParameter("rackName");
String Warehouse = request.getParameter("Warehouse");
String PRackNum = request.getParameter("PRackNum");
%>
<body topmargin="0" bottommargin="0" leftmargin="0" rightmargin="0">
<input type="hidden" id ="row" value=<%=row %>></input>
<input type="hidden" id ="col" value=<%=col %>></input>
<input type="hidden" id ="rackName" value=<%=rackName %>></input>
<input type="hidden" id ="Warehouse" value=<%=Warehouse %>></input>
<input type="hidden" id ="PRackNum" value=<%=PRackNum %>></input>
<div class="drawShow_win" id ="drawShow_win">  </div> 
<div id="my-gui-container_win"></div>
</body>

<script>
var drawShow = document.getElementById('drawShow_win');
var row = document.getElementById('row').getAttribute('value');
var col = document.getElementById('col').getAttribute('value');
var Warehouse = document.getElementById('Warehouse').getAttribute('value');
var PRackNum = document.getElementById('PRackNum').getAttribute('value');
var rackName = document.getElementById('rackName').getAttribute('value').toUpperCase();
const Rack = getRackNumber(row,col);
onThreeJsRender(row,col,Rack);
console.log(rackName);
	
function getRackNumber(rowCnt,cellCnt) {
	 var me = this;
	 const values = [];
	 let currLetter = 'a';
	 for (let i =  cellCnt- 1; i >= 0; i--) {
	   const row = [];
	   for (let j = 0; j < rowCnt; j++) {
	     const number = (i + 1).toString().padStart(2, '0');
	     let letter = currLetter;
	     if (j >= 26) { // if a-z -> aa....az, 26 = A-Z
	       const firstLetter = String.fromCharCode(Math.floor(j / 26) + 96);
	       const secondLetter = String.fromCharCode((j % 26) + 97);
	       letter = firstLetter + secondLetter;
	     } else {
	       letter = String.fromCharCode(currLetter.charCodeAt(0) + j);
	     }
	     row.push(letter + number);
	   }
	   values.push(row);
	 }

	 return values.map(function(row, i) {
	   return [PRackNum].concat(PRackNum, row);
	 });

	}
	
function onThreeJsRender(numRows,numCols,Rack) {
	 var drawShow = document.getElementById('drawShow_win');
	  var framesPerSecond = 60;
	  var me = this;
	  var scene = new THREE.Scene();
	  var camera = new THREE.PerspectiveCamera(45,  window.innerWidth  /  window.innerHeight, 0.1,  window.innerWidth );
	  var squares = [];
	  var labels = [];
	  var squareSize = 1;
	  var squareSpacing = 0.2;
	  var startX = (numRows / 2) * (squareSize + squareSpacing) - squareSpacing / 2;
	  var startY = -(numCols / 2) * (squareSize + squareSpacing) + squareSpacing / 2;
	  camera.position.set(0, 0, -10);
	  camera.updateProjectionMatrix();
	  var renderer = new THREE.WebGLRenderer();
	  renderer.setSize( window.innerWidth ,  window.innerHeight);
	  drawShow.appendChild(renderer.domElement);
	  var controls = new THREE.OrbitControls(camera, renderer.domElement);
	  var cssRenderer = new THREE.CSS2DRenderer();
	  cssRenderer.setSize( window.innerWidth ,  window.innerHeight);
	  cssRenderer.domElement.style.position = 'absolute';
	  cssRenderer.domElement.style.top = 0;
	  drawShow.appendChild(cssRenderer.domElement);
	  var controls2 = new THREE.OrbitControls(camera, cssRenderer.domElement);
	
	  function createScene(numRows,numCols,Rack) {
		  Rack.reverse()
		  for (var col = 0; col < numCols; col++) {
		    for (var row = 0; row < numRows; row++) {
			      var geometry = new THREE.BoxGeometry(squareSize, squareSize, squareSize, 10, 10, 10);
			     // var material = new THREE.MeshBasicMaterial({ color: 0xfffff, wireframe: true });
			      var material = new THREE.MeshBasicMaterial({ color:  0xfffff, wireframe: true });
			      var square = new THREE.Mesh(geometry, material);
				      square.position.x = startX - row * (squareSize + squareSpacing);
				      square.position.y = startY + col * (squareSize + squareSpacing);
			      var text = Rack[col][row+2];
				      square.name = text;
				      scene.add(square);
				      squares.push(square);
				  // ========================= Label =======================
			      var labelDiv = document.createElement('div');
				      labelDiv.className = 'label';
				      labelDiv.textContent = text;
				      labelDiv.name= text;
				      labelDiv.style.marginTop = '-1em';
			      var label = new THREE.CSS2DObject(labelDiv);
				      label.position.copy(square.position);
				      label.position.set(square.position.x , square.position.y, square.position.z);
				      scene.add(label);
				      labels.push(label);
				      cssRenderer.domElement.appendChild(label.element);

			    }
		  }
		  addBlinkEffect(squares);
		  
		}
	  
		
		init();

		function init (){
			settings = {
					'WAREHOUSE_NAME': Warehouse,
					'Row': numRows,
					'Col': numCols,
					'color': '#ffffff',
				};
				
			
			createScene(numRows,numCols,Rack);
			//GUI,상단 툴바
			me.gui = new dat.GUI( { width: 310} );
			
			
					spotLight = new THREE.SpotLight( 0xffffff, 5 );
					spotLight.penumbra = 1;
					spotLight.shadow.focus = 1;
					scene.add( spotLight );
					
					
					const folder1 = me.gui.addFolder( 'Information' );
					const folder2 = me.gui.addFolder( 'Rack_info' );
					
					folder1.add( settings, 'WAREHOUSE_NAME' ).onChange( showModel );
//					folder2.add( settings, 'Row' , 0, 100).onChange( changeRack );
//					folder2.add( settings, 'Col' , 0, 100).onChange( changeRack );
					var  box = me.gui.addFolder('Cube');
					box.add(scene.scale, 'x', 0, 3).name('Width').listen();
					box.add(scene.scale, 'y', 0, 3).name('Height').listen();
					box.add(scene.scale, 'z', 0, 3).name('Length').listen();
					box.open();
					console.log(scene)
					let ctrl = folder2.add( settings, 'Row' , 0, 100).onChange( changeRack );
					let ctrl2 = folder2.add( settings, 'Col' , 0, 100).onChange( changeRack );
					ctrl.domElement.style.pointerEvents = "none";
					ctrl2.domElement.style.pointerEvents = "none";
				
					folder1.open();
					folder2.open();
					var Color = me.gui.addFolder('Color');
					Color.addColor(settings, 'color').onChange(function(value) {
						  var hexColor = value.replace('#', '0x');
						  squares.forEach(function(square) {
						    square.material.color.set(new THREE.Color(value));
						  });
						});
					
					document.getElementById("my-gui-container_win").appendChild(me.gui.domElement);
			
		}
		function showModel(  ) {

		}
		function changeRack( numRows,numCols ) {
			scene.clear();
			createScene(settings.Row, settings.Col, Rack);
		}
		
	  function addBlinkEffect(squares) {

		  var blinkIndex = '';
		  for(var i =0; i <squares.length; i++){
			  var square = squares[i];
			 
			  if(square.name.toUpperCase() == rackName){
				  blinkIndex = i;
				  console.log(i);
			  }
		  }
		  var blinkSpeed = 500; 
		  var originalColor = squares[blinkIndex].material.color.getHex();
		  squares[blinkIndex].material.color.setHex(0xff0000);
		  function toggleBlinkColor() { //하이라이팅
		    if (squares[blinkIndex].material.color.getHex() === originalColor) {
		      squares[blinkIndex].material.color.setHex(0xff0000);
		    } else {
		      squares[blinkIndex].material.color.setHex(originalColor);
		    }
		  }
		  setInterval(toggleBlinkColor, blinkSpeed);
	  }
	  
	 
	function animate() {
	  requestAnimationFrame(animate);
	  scene.rotation.y += 0.01;
	  renderer.render(scene, camera);
	  cssRenderer.render(scene, camera);
	}

	animate();


}
</script>
</html>