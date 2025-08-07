
sap.ui.jsview(
				"app.view.Count",
				{
					getControllerName : function() {
						return "app.view.Count";
					},
					
					createContent : function(oController) {
						


						var goButton = null;
						var rPage = new sap.m.Page({
							
							// title:"Count Locations",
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
							
							
							TotalCount();
							
							var vbox = new sap.m.VBox(
									{
										items : [
										         
										         
											
										     	new sap.m.Text({
													text : "Count Locations"
												}).addStyleClass("label11"),
												
												/*new sap.m.Image({
									        			src:"app/img/piramil.png"
									        		}).addStyleClass("paddingAll"),*/
												
									        		new sap.m.Button("countsub1",{
													text : 'Final Count',
													type : sap.m.ButtonType.Emphasized,
													//setWidth:"100px",
													//press: oController.,changeScreen
													
													press : function(){
														
														CountLabe2.setVisible(true);
														CountLabel.setVisible(true);
														CountLabe3.setVisible(true);
														//materialMasterDataTable.setVisible(true);
														var materialMasterTable = sap.ui.getCore().byId("materialMasterTable");
														materialMasterTable.setVisible(true);
														//electricityDataTable.setVisible(false);
														//Reset();
														TotalCount();
													    loadMaterialMaster();
													            }
												}).addStyleClass("buttonStylem"),
												
												SensorLabel=new sap.ui.commons.Label({text : " ",}),
												//SensorLabel.setText(data[0].Temperature+" "),
												
												
												
												new sap.m.Button("countsub2",{
													text : 'Sorter Out',
													type : sap.m.ButtonType.Emphasized,
													// press: oController.changeScreen2
													press : function(){
														CountLabe2.setVisible(false);
														CountLabel.setVisible(false);
														CountLabe2.setVisible(false);
														//materialMasterDataTable.setVisible(false);
														 var materialMasterTable = sap.ui.getCore().byId("materialMasterTable");
														materialMasterTable.setVisible(false);
														//electricityDataTable.setVisible(false);
														//loadMaterialMaster();
													}
												}).addStyleClass("buttonStylem"),
												SensorLabel2=new sap.ui.commons.Label({text : "0",}),
											
												
											   
												
												new sap.m.Button("countsub3",{
													text : 'Lehr Out',
													type : sap.m.ButtonType.Emphasized,
													 //press: oController.changeScreen3
													press : function(){
														CountLabe2.setVisible(false);
														CountLabel.setVisible(false);
														CountLabe2.setVisible(false);
														//materialMasterDataTable.setVisible(false);
														 var materialMasterTable = sap.ui.getCore().byId("materialMasterTable");
														materialMasterTable.setVisible(false);
														//electricityDataTable.setVisible(false);
														
														
													}
												}).addStyleClass("buttonStylem"),
												
												SensorLabel3=new sap.ui.commons.Label({text : "0",}),
												
											   
												 CountLabe2 = new sap.m.Text({text:" "}).addStyleClass("label1"),	
										         CountLabel = new sap.m.Text({text:"Final Count Location Data"}).addStyleClass("labelcolor"),
										         CountLabe3 = new sap.m.Text({text:" "}).addStyleClass("label1"),
										         CountLabe2.setVisible(false),
										         CountLabel.setVisible(false),
										         CountLabe3.setVisible(false),
										         
												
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
										        
									                      materialMasterDataTable = new sap.m.Table("materialMasterTable",{
										      				    growing : true,
										      				    growingThreshold: 5,
										      				    width : "370px",
										      				  //  inset : false,
										      				  //  mode: "SingleSelectLeft",
										      				  //  showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {}
										      				    }) ,
										      				/* electricityDataTable = new sap.m.Table({
											      				    growing : true,
											      				    growingThreshold: 5,
											      				    width : "300px",
											      				  //  inset : false,
											      				  //  mode: "SingleSelectLeft",
											      				  //  showUnread : true,
											      				    growingScrollToLoad : false,
											      				    selectionChange:function(oEvent) {}
											      				    }) ,*/
									                     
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
							//electricityDataTable.setVisible(false);
						
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      }));
							materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Time"}).addStyleClass("sapMListTbl sapMLabel"),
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
						    		        	 //text: "{Count}",
						    		        	 text: "{Temperature}",
						    		        	 wrapping : false
						    		         })
						    		         ]
						    	});
						     
						     /* electricityDataTable.addColumn(new sap.m.Column({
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
						     */
							
							
							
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
													
													/*
													respoArray = [];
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
													}*/
													
													//console.log("respoArray",respoArray);
													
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
						      
						    /*  var electricityUserModel = new sap.ui.model.json.JSONModel();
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
									
								
								}*/
						      
						  	function Reset(){
								
							    var viewData1={};
							    viewData1.schemaName = schemaPackName;
					            viewData1.cdsName = cdsName;
								   $.ajax({
											type : "POST",
											url : "/"+schemaPackName+"/shopfloor/pulsesensor.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewData1),
											dataType : "json",

											success : function(data) {
												
												//SensorLabel.setText("Total Production Count: "+"   "+data[0].Temperature);
												if(data[0].Count>400){
												var emailBody="Dear Sir,"+'%0A';
												//emailBody=emailBody+'%0A'+"Bottle count Reset done Successfully At Final Count Location"+'%0A';
												emailBody=emailBody+'%0A'+"The Total Bottle count at Final Count Location:"+data[0].Count+'%0A';
												 
												emailBody=emailBody+'%0A'+'%0A'+"Thanks,";
												emailBody=emailBody+'%0A'+"Atachi Software Systems";
												
												var emailsubject = "Bottle Count Report";
												//	var emailtoAddressList = "maniteja@atachisystems.com,Poorav.Sheth@piramal.com,pramendra.singh@piramal.com,Dharmendra.Raninga2@piramal.com";
												var emailtoAddressList = "maniteja@atachisystems.com";
												
												console.log('<><><><><>'+emailBody+"<::>"+emailsubject+"<::>"+emailtoAddressList);
												
												sendEmailNotification(emailBody,emailsubject,emailtoAddressList);
												
											
												}},
											
											
										    
											

										});
								
								
								/*
					           	deleteJSONData = {
											
									};
									
									$
											.ajax({ 
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/Reset.xsjs",
												contentType : "application/json",
												data : JSON.stringify(deleteJSONData),
												dataType : "json",
												success : function(response) {
													ServerResponse.setText(response);
													SensorLabel.setText("0");
													PulseLabel7.setText("0");
													getpulsedata();
													
												},
												error : function(response) {
													console.log("Request Failed==>",
															response);
													if (response.responseText
															.indexOf('<html>') == -1)
														ServerResponse
																.setText(JSON
																		.stringify(response.responseText));
													else
														ServerResponse
																.setText("Invalid Service Name");
												},

											});*/
								
									
									
									

								}
						  	
							function TotalCount() {
								
								var viewData1={};
								    viewData1.schemaName = schemaPackName;
						            viewData1.cdsName = cdsName;
								$.ajax({
											type : "POST",
											 url: "/"+schemaPackName+"/xsds/shopfloor/pulsesensor.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewData1),
											dataType : "json",

											success : function(data) {
												if(data.length>0){
													//alert("1"+data.lenght);
												SensorLabel.setText(data[0].Temperature+" ");
												
												}else{
													//alert("2"+data.lenght);
													
													SensorLabel.setText("0"+" ");

													
												}
												}
										
											
											});
								
							}
						      
						      
						      
						      
						  	function sendEmailNotification(body,subject,toAddressList){
								
								var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
								
								aUrl1=aUrl1+"flag="+"post";
								aUrl1=aUrl1+"&body="+body;
								aUrl1=aUrl1+"&subject="+subject;
								aUrl1=aUrl1+"&toAddresList="+toAddressList;
								aUrl1=aUrl1+"&fromAddress="+"ngimes@atachisystems.com";
							    console.log("passing params as data::"+aUrl1);
								
								
								$.ajax({
									url : aUrl1,
									method : 'POST',
									success : function(myTxt) {
										console.log('manitejaaaa'+myTxt);
									},
									error : function(jqXHR, textStatus, errorThrown) {
										if (jqXHR.responseText == undefined) {
											console.log('undefined value from server');
										} else {

											console.log(jqXHR.responseText);
										}
									}
								});
							}

							
							return vbox;
						};
					
					}		

				});