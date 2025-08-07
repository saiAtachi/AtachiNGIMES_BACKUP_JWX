
sap.ui.jsview(
				"app.view.Gas",
				{
					getControllerName : function() {
						return "app.view.Gas";
					},
					
					createContent : function(oController) {
						
						
						
						
						var goButton = null;
						var rPage = new sap.m.Page({
							
							// title:"Gas Machines",
							showNavButton : true,
							navButtonTap : function() {
								 if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("EnergyManagement");
									}
							},
							content : [/*new sap.m.PullToRefresh({
								 refresh: function(){
									// pullToRefresh.setDescription("Loaded");
									// refreshControl();
								   //  pullToRefresh.hide();
								
								
									  }
								    })*/,getControls()]
						}).addStyleClass("BackgroundStyle");
						
						return rPage; 
						
						
						
						
						
						function getControls() {
							
							
							var vbox = new sap.m.VBox(
									{
										items : [
										         
										         
											
										     	new sap.m.Text({
													text : "Gas Machines"
												}).addStyleClass("label11"),
												
												/*new sap.m.Image({
									        			src:"app/img/piramil.png"
									        		}).addStyleClass("paddingAll"),*/
												
									        		new sap.m.Button("gassub1",{
													text : 'Melter',
													type : sap.m.ButtonType.Accept,
													//setWidth:"100px",
													//press: oController.,changeScreen
													
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster1();
													            }
												}).addStyleClass("buttonStylem"),
												GasLabel1=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("gassub2",{
													text : 'Lehr',
													type : sap.m.ButtonType.Accept,
													// press: oController.changeScreen2
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();
													}
												}).addStyleClass("buttonStylem"),
											
												
												GasLabel2=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("gassub3",{
													text : 'B4',
													type : sap.m.ButtonType.Accept,
													 //press: oController.changeScreen3
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														
														
													}
												}).addStyleClass("buttonStylem"),
												GasLabel3=new sap.ui.commons.Label({text : "0",}),
												
												new sap.m.Button("gassub4",{
													text : 'B5',
													type : sap.m.ButtonType.Accept,													// press: oController.changeScreen4
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel4=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub5",{
													text : 'B6',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel5=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub6",{
													text : 'Mould Heaters/Machines',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel6=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub7",{
													text : 'Distributer',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel7=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub8",{
													text : 'Forhearth',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel8=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub9",{
													text : 'B4A',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel9=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub10",{
													text : 'B4B',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel10=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub11",{
													text : 'B5',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel11=new sap.ui.commons.Label({text : "0",}),
												new sap.m.Button("gassub12",{
													text : 'B6',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												GasLabel12=new sap.ui.commons.Label({text : "0",}),
											/*	 buttonHTML = new sap.ui.core.HTML(
														 
														 {
										    				content : '<div align="left">'
										    	           +' <button align="left" class=" btn-danger btn-block"  style="width:150px;height:35px" onclick="loadMaterialMaster1()">Electricity</button>'
										    	           +' </div>'
										    	           +'<div align="left" style="height:10px">'
										    	          
										    	           +' </div>'
										    				}
														),
														
														
														
												buttonHTML2 = new sap.ui.core.HTML(
																 
																 {
												    				content : '<div align="left">'
												    	           +' <button align="left" class="btn-info btn-block"  style="width:150px;height:35px" onclick="loadMaterialMaster();">Production Count</button>'
												    	           +' </div>'
												    	           +'<div align="left" style="height:10px">'
													    	          
												    	           +' </div>'
												    				}
																),*/
											    /* buttonHTML3 = new sap.ui.core.HTML(
																		 
																		 {
														    				content : '<div align="left">'
														    	           +' <button align="left" class="btn-success btn-block"  style="width:150px;height:35px">Gas</button>'
														    	           +' </div>'
														    	           +'<div align="left" style="height:10px">'
															    	          
														    	           +' </div>'
														    				}
																		),
																		*/
											   /* buttonHTML4 = new sap.ui.core.HTML(
																				 
																				 {
																    				content : '<div align="left">'
																    	           +' <button align="left" class="btn-warning btn-block"  style="width:150px;height:35px">Oil</button>'
																    	           +' </div>'
																    	           +'<div align="left" style="height:10px">'
																	    	          
																    	           +' </div>'
																    				}
																				),*/
																				
																				 
												/*buttonHTML5 = new sap.ui.core.HTML(
																						 
																		 {
																						content : '<div align="left">'
																		    	           +' <button align="left" class="btn-primary btn-block"  style="width:150px;height:35px">Compressed Air</button>'
																		    	           +' </div>'
																		    	           +'<div align="left" style="height:10px">'
																			    	          
																		    	           +' </div>'
																		    				}
																						),*/							
											 	
												// panel =   new sap.m.Panel({
							                           
									                   //   content: [
									                      materialMasterDataTable = new sap.m.Table({
										      				    growing : true,
										      				    growingThreshold: 5,
										      				    width : "300px",
										      				  //  inset : false,
										      				  //  mode: "SingleSelectLeft",
										      				  //  showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {}
										      				    }) ,
										      				 electricityDataTable = new sap.m.Table({
											      				    growing : true,
											      				    growingThreshold: 5,
											      				    width : "300px",
											      				  //  inset : false,
											      				  //  mode: "SingleSelectLeft",
											      				  //  showUnread : true,
											      				    growingScrollToLoad : false,
											      				    selectionChange:function(oEvent) {}
											      				    }) ,
									                     
									                     // ],
								                           //  width: screen.width+"px",
								                            
								                        //     }),
								                             /*scroll = new sap.m.ScrollContainer({
								                            	// width : screen.width+"600px",
								                            	 //width :"600px",
								                                 horizontal : true,
								                                 vertical : true,
								                                 		                            	 
							      				 					  
							      				 					}),
							      				 					scroll.addContent(materialMasterDataTable),*/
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
							      width : "50%",
							      })); 
							      
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Product Count"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 
							      
							
							
						      materialMasterStorageTemplate = new sap.m.ColumnListItem({
						    		type : "Navigation",
						    		unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         
						    		         new sap.m.Text({
						    		        	 text: "{UtcDate}",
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
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 
							      
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Total Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      }));
							      
							
							
						      electricityTemplate = new sap.m.ColumnListItem({
						    		type : "Navigation",
						    		unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         
						    		         new sap.m.Text({
						    		        	 text: "{UtcDate}",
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
							
							  var materialUserModel = new sap.ui.model.json.JSONModel();
						      function loadMaterialMaster() 
								{
						    	  
						    	    var viewData = {};
									viewData.EntityName = "PulseCounterData";
									viewData.Limit = 24;
									viewData.OrderBy = [ {ColumnName : "IndexValue",Desc:true}];
									$.ajax({type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService1.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													materialUserModel.setData({contextRows: datavalue});
													materialMasterDataTable.setModel(materialUserModel);
								  					materialMasterDataTable.bindAggregation("items", { path: "/contextRows", template : materialMasterStorageTemplate});
								      				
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
									$.ajax({type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService1.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													electricityUserModel.setData({contextRows: datavalue});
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
									
								
								}

							
							return vbox;
						};
					
					}		

				});