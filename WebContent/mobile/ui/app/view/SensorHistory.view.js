
sap.ui.jsview(
				"app.view.SensorHistory",
				{
					getControllerName : function() {
						return "app.view.SensorHistory";
					},
					
					createContent : function(oController) {
						
					
						var goButton = null;
						var rPage = new sap.m.Page({
							
							// title:"Sensor Data History",
							showNavButton : true,
							navButtonTap : function() {
								 if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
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
							
							loadMaterialMaster();
							loadMaterialMaster1();

							var vbox = new sap.m.VBox(
									{
										items : [
										         
										         
											
										     	new sap.m.Text({
													text : "Data History"
												}).addStyleClass("label11"),
												
												/*new sap.m.Image({
									        			src:"app/img/piramil.png"
									        		}).addStyleClass("paddingAll"),*/
									        		
									        		
									        		
												
											   /* new sap.m.Button({
													text : 'Final Count',
													type : sap.m.ButtonType.Accept,
													//setWidth:"100px",
													//press: oController.,changeScreen
													
													press : function(){
														materialMasterDataTable.setVisible(true);
														electricityDataTable.setVisible(false);
														loadMaterialMaster();
													            }
												}).addStyleClass("buttonStylem"),
												
												new sap.m.Button({
													text : 'Sorter Out',
													type : sap.m.ButtonType.Accept,
													// press: oController.changeScreen2
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();
													}
												}).addStyleClass("buttonStylem"),
											
												
											   
												
												new sap.m.Button({
													text : 'Lehr Out',
													type : sap.m.ButtonType.Accept,
													 //press: oController.changeScreen3
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														
														
													}
												}).addStyleClass("buttonStylem"),
												*/
												
											/*	new sap.m.Button({
													text : 'Oil',
													type : sap.m.ButtonType.Accept,
													// press: oController.changeScreen4
													press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),
												
												new sap.m.Button({
													text : 'Compressed Air',
													type : sap.m.ButtonType.Accept,
													//press: oController.changeScreen5
													 press : function(){
														materialMasterDataTable.setVisible(false);
														electricityDataTable.setVisible(false);
														//loadMaterialMaster();	
													}
												}).addStyleClass("buttonStylem"),*/
												
											/*	 buttonHTML = new sap.ui.core.HTML(
														 
														 {
										    				content : '<div align="left">'
										    	           +' <button align="left" class=" btn-danger btn-block"  style="width:150px;height:35px" onclick="1()">Electricity</button>'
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
									        	CountLabe2 = new sap.m.Text({text:" "}).addStyleClass("label1"),	
									        	CountLabel = new sap.m.Text({text:"Product Count History"}).addStyleClass("labelcolor"),
									        	CountLabe3 = new sap.m.Text({text:" "}).addStyleClass("label1"),	
											 	
												// panel =   new sap.m.Panel({
							                           
									                   //   content: [
									                      materialMasterDataTable = new sap.m.Table({
										      				    growing : true,
										      				    growingThreshold: 20,
										      				    width : "370px",
										      				  //  inset : false,
										      				  //  mode: "SingleSelectLeft",
										      				  //  showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {}
										      				    }) ,
										      				    
										         ElectricityLabe2 = new sap.m.Text({text:" "}).addStyleClass("label1"),			    
										      	 ElectricityLabel = new sap.m.Text({text:"Electricity History"}).addStyleClass("labelcolor"),
										      	 ElectricityLabe3 = new sap.m.Text({text:" "}).addStyleClass("label1"),
										      	 
										      				 electricityDataTable = new sap.m.Table({
											      				    growing : true,
											      				    growingThreshold: 20,
											      				    width : "370px",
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
							 
						/*	materialMasterDataTable.setVisible(true);
							electricityDataTable.setVisible(true);*/
						
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "100%",
							      })); 
							
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Time"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "100%",
							      }));
							      
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Product Count"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "100%",
							      })); 
							      
							
							
						      materialMasterStorageTemplate = new sap.m.ColumnListItem({
						    		//type : "Navigation",
						    		//unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         
						    		         new sap.m.Text({
						    		        	 text: "{Date}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{Time}",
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
							      width : "100%",
							      })); 
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Time"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "100%",
							      }));
							      
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "100%",
							      })); 
						      electricityDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: " Total Energy Consumption"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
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
							
							  var materialUserModel = new sap.ui.model.json.JSONModel();
						      function loadMaterialMaster() 
								{
						    	  
						    	    var viewData = {};
									viewData.EntityName = "PulseCounterDataHistory";
									viewData.Limit = 24;
									viewData.OrderBy = [ {ColumnName : "IndexValue",Desc:true}];
									//viewData.TimeZone = [{ColumnName : "Date"},{ColumnName : "NextUtcDate"}];
									//viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
													
													
													/*respoArray = [];
													for(i=0;i<datavalue.length;i++){
														obj={};
														
														  var ConvertTime=new Date(datavalue[i].Date);
														  var hours = ConvertTime.getHours();
														  var minutes = ConvertTime.getMinutes();
														  var ampm = hours >= 12 ? 'pm' : 'am';
														  hours = hours % 12;
														  hours = hours ? hours : 12; // the hour '0' should be '12'
														  minutes = minutes < 10 ? '0'+minutes : minutes;
														  var strTime = hours + ':' + minutes + ' ' + ampm;
														  var Date1 = datavalue[i].Date.split(" ");
														
														obj.Date=Date1[0];
														obj.Time =  strTime;
														obj.Count=datavalue[i].Count;
														obj.SumTemp=datavalue[i].SumTemp;
														respoArray.push(obj);
													}
													
													console.log("respoArray",respoArray);
													
													materialUserModel.setData({contextRows: respoArray});
													materialMasterDataTable.setModel(materialUserModel);
								  					materialMasterDataTable.bindAggregation("items", { path: "/contextRows", template : materialMasterStorageTemplate});
								      				*/
                                                
                                                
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
									
								
								}

							
							return vbox;
						};
					
					}		

				});