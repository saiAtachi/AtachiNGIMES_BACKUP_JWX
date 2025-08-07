sap.ui.jsview("com.atachi.base.shopfloor.Assetmgnt",
				{getControllerName : function() {
						return "com.atachi.base.shopfloor.Assetmgnt";
					},
					createContent : function(oController) {
						console.log("ScreenName:Assetmgnt.view.js");
						var parNodes = [];
						var parNodesName = [];
						var keyArray=[];
						var parentArray=[];
						var keyParentArray=[];
						var keyNameArray = [];
						loadInitData();
						function loadInitData(){
							
							var jsonObj = { "class": "go.TreeModel",
								  "nodeDataArray": [ 
								{"key":1, "name":"Hierarchy", "parent":""},
								{"key":"-1", "name":"Furnace A", "title":"", "parent":1},
								{"key":"-2", "name":"Machine A", "title":"", "parent":"-1"},
								{"key":"-3", "name":"Section A", "title":"", "parent":"-2"},
								{"key":"-4", "name":"Mold 1", "title":"", "parent":"-3"},
								{"key":"-5", "name":"Mold 2", "title":"", "parent":"-3"},
								{"key":"-7", "name":"Section B", "title":"", "parent":"-2"},
								{"key":"-8", "name":"Mold 4", "title":"", "parent":"-7"},
								{"key":"-9", "name":"Mold 5", "title":"", "parent":"-7"},
								{"key":"-10", "name":"Mold 6", "title":"", "parent":"-7"},
								{"key":"-11", "name":"Section AA", "title":"", "parent":"-2"},
								{"key":"-12", "name":"Mold 7", "title":"", "parent":"-11"},
								{"key":"-13", "name":"Section AAA", "title":"", "parent":"-2"}
								 ]};
							
							
							var kp = {};
							var kn = {};
							for(i=0;i<jsonObj.nodeDataArray.length;i++){
								
								keyArray.push(jsonObj.nodeDataArray[i].key);
								parentArray.push(jsonObj.nodeDataArray[i].parent);
								var k="";
								var v="";
								var n ="";
								k=jsonObj.nodeDataArray[i].key;
								v=jsonObj.nodeDataArray[i].parent;
								n=jsonObj.nodeDataArray[i].name;
								//console.log("key:"+k+":value:"+v);
								kp[k]=v;
								kn[k]=n;
								keyParentArray.push(kp);
								keyNameArray.push(kn);
								
							}
							
							var  count = {}; 
							parentArray.forEach(function(i){
								count[i] = (count[i]||0)+1;  });
							console.log("number of times: "+count);
							
							
							//***********************finding depth***********************************
							var min = Math.min.apply(null, parentArray);
							var par="";
							
							for(i=0;i<keyParentArray.length;i++){
							
									parNodes.push(min);
									if(min==""){
										parNodes.push(min);
										break;
									}
									par = keyParentArray[0][min];
									min=par;
							}
							//***********************************************************************
							
							//***************************finding names of parent nodes****************
							  
							  /*for(i=0;i<parNodes.length;i++){
								  
								  var name = keyNameArray[0][parNodes[i]];
								  parNodesName.push(name);
							  }*/
							
							//************************************************************************
							
						}
						console.log("parentNodes of the JSON::-->>"+parNodes);
						var depth=parNodes.length;
						var layoutUnit = new sap.ui.commons.layout.MatrixLayout(
								{
									width : '1070px',
									columns : 10,
									widths : [ '50px', '50px', '50px',
											'50px', '50px', '50px', '50px',
											'50px','50px', '50px']											
								});	
						var panelcell=[];
						
						var buttonPanel=[];
						
						for(i=0;i<depth;i++){
						panelcell[i] = new sap.ui.commons.layout.MatrixLayoutCell();
						panelcell[i].setColSpan(5);
						buttonPanel[i] = new sap.ui.commons.Panel();
						buttonPanel[i].setTitle(new sap.ui.core.Title({
								text : keyNameArray[0][parNodes[i]],
							}));
						 panelcell[i].addContent(buttonPanel[i]);
						}
						var j=depth%2;
						var k=depth/2;
						var l=0;
						for(i=0;i<k;i++){
								 layoutUnit.createRow(panelcell[l],panelcell[l+1]);
								 l=l+2;
							 }
						if(j==1){
							layoutUnit.createRow(panelcell[k*2+1]);
						}
								 /*if(i+1<=depth){
									 console.log("iffff");
								 layoutUnit.createRow(panelcell[i],panelcell[i+1]);
								 }
								 else{
									 console.log("elseeee");
									 layoutUnit.createRow(panelcell[i]);
								 }*/
						
						
						
						return layoutUnit;
						
					}});