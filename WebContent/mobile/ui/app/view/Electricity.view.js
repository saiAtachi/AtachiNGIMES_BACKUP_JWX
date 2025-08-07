
sap.ui.jsview(
				"app.view.Electricity",
				{
					getControllerName : function() {
						return "app.view.Electricity";
					},
					
					createContent : function(oController) {
						
						
						
						
						var goButton = null;
						var rPage = new sap.m.Page({
							
							 //title:"Electricity Machines",
							showNavButton : true,
							navButtonTap : function() {
								 if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("EnergyManagement");
									}
							},
							content : [/*pullToRefresh = new sap.m.PullToRefresh({
								 refresh: function(){
									 pullToRefresh.setDescription("Loaded");
									// refreshControl();
									// app.to("Electricity");
									 //loadMaterialMaster1();
								   //  pullToRefresh.hide();
								
								
									  }
								    }),*/getControls()]
						}).addStyleClass("BackgroundStyle");
						
						return rPage; 
					
						
						function getControls() {
							
							
							
							//alert('getting control');
							var vbox = new sap.m.VBox(
									{
										items : [
										         
										         
											
										     	new sap.m.Text({
													text : "Electricity Machines"
												}).addStyleClass("label11"),
												
											/*	new sap.m.Image({
									        			src:"app/img/piramil.png"
									        		}).addStyleClass("paddingAll"),*/
												
									        		new sap.m.Button("Powersub1",{
													text : 'Lehr In',
													type : sap.m.ButtonType.Reject,
													//setWidth:"100px",
													//press: oController.,changeScreen
													
													press : function(){
														
														PowerLabe2.setVisible(true);
														PowerLabe1.setVisible(true);
														PowerLabe3.setVisible(true);
														//materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(true);
														electricityTable.focus();
														TotalEnergy();
														loadMaterialMaster1();
														
													            }
												}).addStyleClass("buttonStylem"),
												
												EnergyLabel=new sap.ui.commons.Label("energyLable",{text : "",}),
												
												new sap.m.Button("Powersub2",{
													text : 'Lehr Out',
													type : sap.m.ButtonType.Reject,
													// press: oController.changeScreen2
													press : function(){
														PowerLabe2.setVisible(false);
											        	PowerLabe1.setVisible(false);
											        	PowerLabe3.setVisible(false);
											        	
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														//Material1Table.focus();
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//electricityDataTable.setVisible(false);
													//	loadhumidity();
													}
												}).addStyleClass("buttonStylem"),
												
												EnergyLabel2=new sap.ui.commons.Label({text : "0",}),
											
												
											   
												
												new sap.m.Button("Powersub3",{
													text : 'Sorted Out',
													type : sap.m.ButtonType.Reject,
													 //press: oController.changeScreen3
													press : function(){
														PowerLabe2.setVisible(false);
											        	PowerLabe1.setVisible(false);
											        	PowerLabe3.setVisible(false);
														materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//electricityDataTable.setVisible(false);
														
														
													}
												}).addStyleClass("buttonStylem"),
												EnergyLabel3=new sap.ui.commons.Label({text : "0",}),
												
												
												new sap.m.Button("Powersub4",{
													text : 'IRIS-Inspection M/C',
													type : sap.m.ButtonType.Reject,
													// press: oController.changeScreen4
													press : function(){
														PowerLabe2.setVisible(false);
											        	PowerLabe1.setVisible(false);
											        	PowerLabe3.setVisible(false);
														materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												EnergyLabel4=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("Powersub5",{
													text : 'Hay Inspection M/c',
													type : sap.m.ButtonType.Reject,
													//press: oController.changeScreen5
													 press : function(){
														PowerLabe2.setVisible(false);
												        PowerLabe1.setVisible(false);
												        PowerLabe3.setVisible(false);
														materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														//electricityDataTable.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												EnergyLabel5=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("Powersub6",{
													text : 'SW Machine',
													type : sap.m.ButtonType.Reject,
													//press: oController.changeScreen5
													 press : function(){
														PowerLabe2.setVisible(false);
													    PowerLabe1.setVisible(false);
													    PowerLabe3.setVisible(false);
														materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);	
														//electricityDataTable.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												EnergyLabel6=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("Powersub7",{
													text : 'Final Count',
													type : sap.m.ButtonType.Reject,
													//press: oController.changeScreen5
													 press : function(){
													    PowerLabe2.setVisible(false);
												        PowerLabe1.setVisible(false);
												        PowerLabe3.setVisible(false);
														materialMasterDataTable.setVisible(false);
														var Material1Table = sap.ui.getCore().byId("materialTable");
														Material1Table.setVisible(false);
														//electricityDataTable.setVisible(false);
														var electricityTable = sap.ui.getCore().byId("electricityTable");
														electricityTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												EnergyLabel7=new sap.ui.commons.Label({text : "0",}),
												
												
												PowerLabe2 = new sap.m.Text({text:" "}).addStyleClass("label1"),	
									        	PowerLabe1 = new sap.m.Text({text:"Lehr In Machine Data"}).addStyleClass("labelcolor"),
									        	PowerLabe3 = new sap.m.Text({text:" "}).addStyleClass("label1"),
									        	PowerLabe2.setVisible(false),
									        	PowerLabe1.setVisible(false),
									        	PowerLabe3.setVisible(false),
										         
												
											
									                      materialMasterDataTable = new sap.m.Table("materialTable",{
										      				    growing : true,
										      				    growingThreshold: 5,
										      				    width : "300px",
										      				  //  inset : false,
										      				  //  mode: "SingleSelectLeft",
										      				  //  showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {}
										      				    }) ,
										      				 electricityDataTable = new sap.m.Table("electricityTable",{
											      				    growing : true,
											      				    growingThreshold: 5,
											      				    width : "370px",
											      				  //  inset : false,
											      				  //  mode: "SingleSelectLeft",
											      				  //  showUnread : true,
											      				    growingScrollToLoad : false,
											      				    selectionChange:function(oEvent) {}
											      				    }) ,
									                    
													],
													
													
													
													
													
													
													
											justifyContent : sap.m.FlexJustifyContent.Start,
											alignItems : sap.m.FlexAlignItems.Center
						
									});
							
							//PowerButton.setIcon("app/img/elenew.png");
							 
							materialMasterDataTable.setVisible(false);
							electricityDataTable.setVisible(false);
						
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "70%",
							      })); 
							      
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Humidity"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "30%",
							      })); 
							      
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Temperature"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "30%",
							      })); 
							      
							
							
						      materialMasterStorageTemplate1 = new sap.m.ColumnListItem({
						    		type : "Navigation",
						    		unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         
						    		         new sap.m.Text({
						    		        	 text: "{Date}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{Humidity}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{Temperature}",
						    		        	 wrapping : false
						    		         })
						    		         ]
						    	});
						     
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "Phone",
							      width : "100%",
							      })); 
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Time"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "Phone",
							      width : "100%",
							      }));
							      
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "Phone",
							      width : "100%",
							      })); 
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Total Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "Phone",
							      width : "100%",
							      }));
							      
							
							
						      electricityTemplate = new sap.m.ColumnListItem({
						    		//type : "Navigation",
						    		//unread : false,
						    		vAlign : "Middle",
						    		
						    		
						    		
						    		cells : [
						    		         
						    		         new sap.m.Text({
						    		        	 text: "{UtcDate}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{Time}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{Temperature}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{SumTemp}",
						    		        	 wrapping : false
						    		         })
						    		         ]
						    	});
						     
							
							
							
							/*function addMainComponents() {
								vbox.removeAllItems();
								//vbox.addItem(equipmenytNameLabel);
								vbox.addItem(PowerButton);
								vbox.addItem(CountButton);
								vbox.addItem(AirButton);
								vbox.addItem(GasButton);
								vbox.addItem(OilButton);
								//vbox.addItem(buttonHTML);
								
								
								
							}*/
						      
						     /* setInterval(function() {
									
									loadhumidity();
									
								
								},5000);*/
							
							  var materialUserModel = new sap.ui.model.json.JSONModel();
						      function loadhumidity() 
								{
						    	  
						    	    var viewData = {};
									viewData.EntityName = "Humidity1";
									viewData.Limit = 24;
									viewData.OrderBy = [ {ColumnName : "IndexValue",Desc:true}];
									viewData.schemaName = schemaPackName;
						            viewData.cdsName = cdsName;
									$.ajax({type : "POST",
												url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													materialUserModel.setData({contextRows: datavalue});
													materialMasterDataTable.setModel(materialUserModel);
								  					materialMasterDataTable.bindAggregation("items", { path: "/contextRows", template : materialMasterStorageTemplate1});
								      				
												},
												error : function(response) 
												{
													sap.m.MessageToast.show("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												},

											});
									
								
								}
						      
						      
						 	 var electricityUserModel = new sap.ui.model.json.JSONModel();
						      function loadMaterialMaster1() 
								{
						    	  
						    	
						    	    var viewData = {};
									viewData.EntityName = "ElectricityData";
									viewData.Limit = 24;
									viewData.OrderBy = [ {ColumnName : "IndexValue",Desc:true}];
									viewData.TimeZone = [{ColumnName : "UtcDate"},{ColumnName : "NextUtcDate"}];
									viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
									viewData.schemaName = schemaPackName;
						            viewData.cdsName = cdsName;
									$.ajax({type : "POST",
												url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													
													respoArray = [];
													for(i=0;i<datavalue.length;i++){
														obj={};
														
														  var ConvertTime=new Date(datavalue[i].UtcDate);
														  var hours = ConvertTime.getHours();
														  var minutes = ConvertTime.getMinutes();
														  var ampm = hours >= 12 ? 'pm' : 'am';
														  hours = hours % 12;
														  hours = hours ? hours : 12; // the hour '0' should be '12'
														  minutes = minutes < 10 ? '0'+minutes : minutes;
														  var strTime = hours + ':' + minutes + ' ' + ampm;
														  var Date1 = datavalue[i].UtcDate.split(" ");
														
														obj.UtcDate=Date1[0];
														obj.Time =  strTime;
														obj.Temperature=datavalue[i].Temperature;
														obj.SumTemp=datavalue[i].SumTemp;
														respoArray.push(obj);
													}
													
													
													console.log("respoArray",respoArray);
													electricityUserModel.setData({contextRows: respoArray});
													electricityDataTable.setModel(electricityUserModel);
													electricityDataTable.bindAggregation("items", { path: "/contextRows", template : electricityTemplate});
								      				
												},
												error : function(response) 
												{
													sap.m.MessageToast.show("Request Failed==>",response);
													if (response.responseText.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												},

											});
									
								
								};
						      
						     

						      
						      function TotalEnergy() {
						            var viewData1={};
						            viewData1.schemaName = schemaPackName;
						            viewData1.cdsName = cdsName;
								$.ajax({
											type : "POST",
											url: "/"+schemaPackName+"/xsds/shopfloor/energysensor.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewData1),
											dataType : "json",

											success : function(data) {
												/*
												var totalenergy=0;
												
												for(var i=0;i<data.length;i++){
													var data1=data[i].Temperature.split(' ');
													totalenergy=totalenergy+parseFloat(data1[0]);
												}
												
												totalenergy=totalenergy.toFixed(4);
												*/
												EnergyLabel.setText(data[0].SumTemp+" "+"Kwh");
											
											
											},
											
											
										    
											

										});
								

							}

						      TotalEnergy();
							return vbox;
						};
					
					}		

				});