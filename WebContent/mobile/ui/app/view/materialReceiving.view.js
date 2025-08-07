sap.ui
		.jsview(
				"app.view.materialReceiving",
				{
					getControllerName : function() {
						return "app.view.materialReceiving";
					},
					createContent : function(oController) {
						 
						 var ValidationRegex = {
								 ATA_202_NUMERIC:/^[0-9 ]*$/,ATA_205_FLOAT: /(\d{1,3}\.(?=\d{1,3}))/
  									
  									 
  							};
				    var materialReceivingPage = new sap.m.Page({
				     
				  	  title:"Material Receiving ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
				      showNavButton: true,
				      footer: oFooter,
				      navButtonTap: function()
				      {
				    	  if(saveLaunchPad!="" ){
								app.to("launchPad");
							}
							else{
							app.to("screenSelection");
							}
				    	  
				    	 
				      },
				      content: getControls()
				        }).addStyleClass("BackgroundStyle");
				   // createPartMaster 
				   
				  return materialReceivingPage;	
				  function getControls() {					  
						lossQtyflag=true;
						receivingQtyFlag=true;
						pSerialNumberflag=true;
						uomflag=true;
						var vbox = new sap.m.VBox({
							items : [	
							         
							         pullToRefresh = new sap.m.PullToRefresh({
										 refresh: function(){
										 pullToRefresh.setDescription("Loaded");
										 	   getControls();
											   //pullToRefresh.hide();
									
									
										  }
								         }),

									    partNumberLabel = new sap.m.Text({text:"Part Number:"}).addStyleClass("label1"),
									    partIdCombo	= new sap.m.Select({width:'250px',change:function(){
										console.log("hi");
										var selectedPartName = partIdCombo.getSelectedItem().getText().split("__");
	                                    sap.m.MessageToast.show(selectedPartName);
	                                    var oAttributeMapData = {};
	                					oAttributeMapData.EntityName = "Part";
	                					oAttributeMapData.Condition =  [{ColumnName : "PartName",Value : selectedPartName[0]},{ColumnName : "PartRevision",Value : selectedPartName[1]}];
	                					oAttributeMapData.Projection = {
	                							UOM : true
	                					};
	                					$.ajax({type : "POST",url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	        								contentType : "application/json",
	        								data : JSON.stringify(oAttributeMapData),
	        								dataType : "json",
	        								success : function(data) 
	        								{
	        									//console.log("sample",equip);							
												var uomTemplate = new sap.ui.core.ListItem({text : "{uomFromPath>UOM}"});
												
												var uomModel = new sap.ui.model.json.JSONModel();
												uomModel.setData({uomPathRows : data});
												sap.ui.getCore().setModel(uomModel,"uomFromPath");
												uomcombo.bindItems("uomFromPath>/uomPathRows",uomTemplate);
												
												
	        									//uomcombo.addItem(new sap.ui.core.ListItem({text : ''}));
	        									//uomcombo.addItem(new sap.ui.core.ListItem({text : data[0].UOM}));
	        							    },
											error : function(response) {
												sap.m.MessageToast.show("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},
	        			        	});
									}				
									}),
									pSerialNumberLabel = new sap.m.Text({text:"PSerialNumber:"}).addStyleClass("label1"),
									pSerialNumbertxt	= new sap.m.Input({width:'250px',liveChange:function(){
										pSerialNumberflag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										 /*if(currentValue.length>ValidationLimits.ATA_130_PART_PART_NAME_MAX_LENGTH)
									    	   sap.m.MessageToast.show("ERROR","Part Description",ValidationMessages.ATA_0044_PART_DESC_MAX_ERROR);
										   else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									    	   sap.m.MessageToast.show("ERROR","Part Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);
										   else*/ if(currentValue.charAt("0") == " ")
										   		sap.m.MessageToast.show("ERROR--PSerialNumber is Empty or Zero");
										   else
									    	   {
									       this.setValueState(sap.ui.core.ValueState.Success);
									       pSerialNumberflag=true;
									    	   }
									}
									}),
									receivingDefectsLabel = new sap.m.Text({text:"Receiving Defects:"}).addStyleClass("label1"),
									receivingDefectscombo	= new sap.m.Select({width:'250px'
									}),
									uomLabel  = new sap.m.Text({text:"UOM:"}).addStyleClass("label1"),
									uomcombo     = new sap.m.Select({width:'250px',liveChange : function(){
							        	uomflag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										  /* if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									    	   sap.m.MessageToast.show("ERROR--UOM is Not a Alpha Numeric");
										   else */if(currentValue.charAt("0") == " ")
										   		sap.m.MessageToast.show("ERROR--UOM is Empty or Zero");
										   else
									    	   {
									       this.setValueState(sap.ui.core.ValueState.Success);
									       uomflag=true;
									    	   }
									    	   
									  }
									}),	
									receivingQtyLabel = new sap.m.Text({text:"Receiving Quantity:"}).addStyleClass("label1"),
									receivingQtytxt	= new sap.m.Input({width:'250px',liveChange : function(){
				                    	receivingQtyFlag=false;
										 var currentValue=this.getValue();
										 this.setValueState(sap.ui.core.ValueState.Error);
										
										  /* if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
									    	   sap.m.MessageToast.show("ERROR--Receiving Quantity is Not a Numeric");
									       else */if(currentValue ==0 &&currentValue!=" ")
										   		sap.m.MessageToast.show("ERROR--Receiving Quantity must greater than Zero");
									       else if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC)&&!currentValue.match(ValidationRegex.ATA_205_FLOAT))
									    	   sap.m.MessageToast.show("Please Enter Float or Integer");
									       else
								    	   {
								    	   		this.setValueState(sap.ui.core.ValueState.Success);
								       			receivingQtyFlag=true;
								       			return true;
								    	   }
									    	   
									  }
									}),
									lossQtyLabel = new sap.m.Text({text:"Loss Quantity:"}).addStyleClass("label1"),
									lossQtytxt	= new sap.m.Input({width:'250px',liveChange : function(){
			                    		lossQtyflag=false;
			                    		lossReasontxt.setEnabled(false);
									 var currentValue=this.getValue();
									 this.setValueState(sap.ui.core.ValueState.Error);
									 /*if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
										 sap.m.MessageToast.show("ERROR--Loss Quantity is Not a Numeric");
									   else*/
								
									 if(parseInt(currentValue)>=parseInt(receivingQtytxt.getValue()))
								    	   sap.m.MessageToast.show("ERROR--Loss Quantity Not Less Than Receiving Quantity");
									   else if(currentValue.charAt("0") == " ")
									   		sap.m.MessageToast.show("ERROR--Loss Quantity is Empty or Zero");
									   else if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC)&&!currentValue.match(ValidationRegex.ATA_205_FLOAT))
								    	   sap.m.MessageToast.show("Please Enter Float or Integer value");
									   //else if(currentValue.charAt("0") == " ")
									   	//	sap.m.MessageToast.show("ERROR--Loss Quantity is Empty or Zero");
									 			
									   else
								    	   {
									       		this.setValueState(sap.ui.core.ValueState.Success);
									       		lossQtyflag=true;
									       		lossReasontxt.setEnabled(true);
								       
								    	   }
								    	   
								  }
									}),
									lossDefectsLabel = new sap.m.Text({text:"Loss Reason:"}).addStyleClass("label1"),
									lossDefectscombo	= new sap.m.Select({width:'250px'
									}),
									lossReasonLabel = new sap.m.Text({text:"Comment"}).addStyleClass("label1"),
									lossReasontxt	= new sap.m.TextArea({width:'250px'
									}),									
                                  
									
									passButtonButton = new sap.m.Button({text: 'Submit', 
					                        type: sap.m.ButtonType.Accept
					                        ,press: createPartMaster
					                      }).addStyleClass("buttonStyle"), 
					                 panel =   new sap.m.Panel({
					                           
					                   content: [
					                      materialMasterDataTable = new sap.m.Table({
						      				    growing : true,
						      				    growingThreshold: 3,
						      				    width : "800px",
						      				    inset : false,
						      				    mode: "SingleSelectLeft",
						      				    showUnread : true,
						      				    growingScrollToLoad : false,
						      				    selectionChange:function(oEvent) {}
						      				    }) 
					                      ],
				                             width: screen.width+"px",
				                            
				                             }),
				                             scroll = new sap.m.ScrollContainer({
			      				 				  
				                            	 width : screen.width+"px",
				                                 horizontal : true,
				                                 vertical : true,
				                                 		                            	 
			      				 					  
			      				 					}),
			      				 					scroll.addContent(materialMasterDataTable),
									],
							justifyContent : sap.m.FlexJustifyContent.Start,
							alignItems : sap.m.FlexAlignItems.Center
						});
						
						
                          clearallfield();
                         function clearallfield(){
                        	/* lossReasontxt
                        	 partIdCombo
                        	 materialMasterDataTable*/
                         }
						  loadMaterialMaster();
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PartNumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PartRevision"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PSerialNumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      }));
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ReceivingDefects"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						 
						materialMasterDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ReceivedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      }));
						      
						materialMasterDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "LossQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						     
						      materialReceivingTemplate = new sap.m.ColumnListItem({
						    		type : "Navigation",
						    		unread : false,
						    		vAlign : "Middle",
						    		cells : [
						    		         new sap.m.Text({
						    		        	 text : "{PartNumber}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{PartRevision}",
						    		        	 wrapping : false
						    		         }),
						    		         new sap.m.Text({
						    		        	 text: "{PSerialNumber}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{ReceivingDefects}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{ReceivedQuantity}",
						    		        	 wrapping : false
						    		         }), 
						    		         new sap.m.Text({
						    		        	 text: "{LossQuantity}",
						    		        	 wrapping : false
						    		         })
						    		         ]
						    	});
						     
						      
						      var oAttributeMapData_part = {};
								oAttributeMapData_part.EntityName = "Part";
								oAttributeMapData_part.Condition =  [{ColumnName : "PartType",Value : "COMPONENT" ,ConType:"or"},{ColumnName : "PartType",Value : "SEMI-FINISHED",ConType:"or"}];
								
								oAttributeMapData_part.Projection = {
									PartName : true,
									PartRevision : true
								};
								$.ajax({	type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(oAttributeMapData_part),
											dataType : "json",
											success : function(data) {
												
													for (var i = 0; i < data.length; i++) {
														partIdCombo.addItem(new sap.ui.core.ListItem({text : data[i].PartName+ "__"+ data[i].PartRevision
													    }));
													}
													partIdCombo.setValue("");
											},
											error : function(response) {
											   	    sap.m.MessageToast.show("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},

										});
								
								var oAttributeMapData = {};
								oAttributeMapData.EntityName = "ReasonCodes";
								oAttributeMapData.Projection = {
										ReasonCodesName : true,Category:true
								};
								$.ajax({	type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(oAttributeMapData),
											dataType : "json",
											success : function(data) {
													for (var i = 0; i < data.length; i++) 
													{
														console.log(data[i].Category);
														if(data[i].Category=="MATERIAL RECEIVING"){
														receivingDefectscombo.addItem(new sap.ui.core.ListItem({text : data[i].ReasonCodesName}));}
														else if((data[i].Category=="LOSS REASON"))
														{
															lossDefectscombo.addItem(new sap.ui.core.ListItem({text : data[i].ReasonCodesName}));
														}   
													}
													lossDefectscombo.setValue("");
													receivingDefectscombo.setValue("");
											},
											error : function(response) {
												sap.m.MessageToast.show("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},

										});
						      
								function createPartMaster() {
			                    	var createJSONData = {};
			                    	var data = {};
			                    		//data.PartMasterKey    = partNumbertxt.getValue();		                    	 
			                    	    if(verifyInputField())
			                    	    	{
			                    	    	console.log("sassdf"+uomcombo.getName()); 
			                    	    var partid               = partIdCombo.getSelectedItem().getText().split("__");
			                    		data.PartNumber			 = partid[0];
			                    		data.PartRevision		 = partid[1];
			                    		data.PSerialNumber		 = pSerialNumbertxt.getValue();
			                    		data.ReceivingDefects 	 = receivingDefectscombo.getSelectedItem().getText();
			                    		data.UOM				 = uomcombo.getSelectedItem().getText();
			                    		data.ReceivedQuantity 	 = parseInt(receivingQtytxt.getValue());
			                    		data.LossQuantity		 = parseInt(lossQtytxt.getValue());
			                    		data.LossReason 		 = lossDefectscombo.getSelectedItem().getText();
			                    		data.Comment 			 = lossReasontxt.getValue();
			                    		createJSONData.JSONEntityData = data;
			                    		$.ajax({	type : "POST",
			                    					url : "/AtachiNGIMES/xsds/designer/MaterialMaster.xsjs",
			                    					contentType : "application/json",
			                    					data : JSON.stringify(createJSONData),
			                    					dataType : "json",
			                    					success : function(response) {sap.m.MessageToast.show("Result==>"+response);
			                    					sap.m.MessageToast.show(JSON.stringify(response));
			                    						loadMaterialMaster();
			                    						console.log("sassdf"+uomcombo.getName());
			                    						//console.log("sassdf"+uomcombo.getValue());
			                    						 console.log("sassdf"+uomcombo.getSelectedItem());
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
			                    	    else
			                    	    	{
			                    	    	sap.m.MessageToast.show("Please correct the input fields.");
			                    	    	}
			                    			
			                    		
			                    }	
								
						      function loadMaterialMaster() 
								{
						    	    var materialUserModel = new sap.ui.model.json.JSONModel();
									var viewData = {};
									viewData.EntityName = "MaterialMaster";
									viewData.Projection = {PartNumber:true,PartRevision:true,PSerialNumber:true,ReceivingDefects:true,UOM:true,ReceivedQuantity:true,LossQuantity:true,LossReason:true,Comment:true};
									viewData.Limit =500;
									$.ajax({type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(datavalue) 
												{
													console.log("datavalue",datavalue);
													
													materialUserModel.setData({contextRows: datavalue});
													materialMasterDataTable.setModel(materialUserModel);
								  					materialMasterDataTable.bindAggregation("items", { path: "/contextRows", template : materialReceivingTemplate});
								      				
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
						      function verifyInputField()
								{
									
									if(!uomflag || uomcombo.getSelectedItem().getText() =='')
										{
										 uomcombo.setValueState(sap.ui.core.ValueState.Error);
										 sap.m.MessageToast.show("ERROR--UOM is Null or Zero");
										 return false;
										}
									else if(!receivingQtyFlag || receivingQtytxt.getValue()=='')
									{
										receivingQtytxt.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("ERROR--Receiving Quantity is Null or Zero");
									return false;
									}
									else if(!lossQtyflag || lossQtytxt.getValue()=='')
										{
										lossQtytxt.setValueState(sap.ui.core.ValueState.Error);	
										sap.m.MessageToast.show("ERROR--Loss Quantity  is Null or Zero");
										return false;
										}
									
									
									else if(!pSerialNumberflag|| pSerialNumbertxt.getValue()=='')
										{
										pSerialNumbertxt.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("ERROR--Serial Number is Null or Zero");
										return false;
										}
								return true;
								}
						return vbox;

					}
					}

				});


