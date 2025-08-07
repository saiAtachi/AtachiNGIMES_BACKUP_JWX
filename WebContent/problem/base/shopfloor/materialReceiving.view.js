sap.ui
		.jsview(
				"problem.base.shopfloor.materialReceiving",
				{
					getControllerName : function() {
						return "problem.base.shopfloor.materialReceiving";
					},
					createContent : function(oController) {
						var materialCols = {
								"cols" : [
										{
											"ColumnName" : "PartNumber",
											"BindingAttribute" : "PartNumber"
										},
										{
											"ColumnName" : "PartRevision",
											"BindingAttribute" : "PartRevision"
										},
										{
											"ColumnName" : "PSerialNumber",
											"BindingAttribute" : "PSerialNumber"
										},
										{
											"ColumnName" : "ReceivingDefects",
											"BindingAttribute" : "ReceivingDefects"
										}
										,
										{
											"ColumnName" : "LossReason",
											"BindingAttribute" : "LossReason"
										},
										{
											"ColumnName" : "ReceivedQuantity",
											"BindingAttribute" : "ReceivedQuantity"
										},
										{
											"ColumnName" : "LossQuantity",
											"BindingAttribute" : "LossQuantity"
										
										},
										{
											"ColumnName" : "UOM",
											"BindingAttribute" : "UOM"
										},
										{
											"ColumnName" : "Comment",
											"BindingAttribute" : "Comment"
										},
										]
							};
							
							//var materialUserModel = new sap.ui.model.json.JSONModel();
						  //  var partMasterPanel = new sap.ui.commons.Panel().setText("Part Master");
					        var layoutNew = new sap.ui.commons.layout.MatrixLayout({
					            width: "auto",columns : 8,
								widths : [ '180px', '180px' ,'180px']
					        });
					      //  partMasterPanel.addContent(layoutNew);
					        
					        lossQtyflag=true;
							receivingQtyFlag=true;
							pSerialNumberflag=true;
							uomflag=true;
							
							var materialMasterDataTable = new sap.ui.table.DataTable({
								// width: "50%",
								visibleRowCount : 10,
								selectionMode : sap.ui.table.SelectionMode.Single
							});
							materialMasterDataTable.setWidth("1088px");							
					
							
							loadMaterialMaster();
							
					        var partNumberLabel = new sap.ui.commons.Label({text: "Part Number:"});
					        partIdCombo = new sap.ui.commons.ComboBox(
			                              {
		 	                                editable: true,
			                                change:function(oEvent)
			                                {
			                                	console.log("Inside");
			                                    var selectedPartName = partIdCombo.getValue().split("__");
			                                    console.log(selectedPartName);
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
			        								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
			        								{
			        									uomcombo.setValue(data[0].UOM);
			        							    },
													error : function(response) {
														console.log("Request Failed==>",response);
														if (response.responseText.indexOf('<html>') == -1)
															ServerResponse.setText(JSON.stringify(response.responseText));
														else
															ServerResponse.setText("Invalid Service Name");
													},
			        			        	});
			                                }
			                              });
							
							
							
					    	
					        var pSerialNumberLabel = new sap.ui.commons.Label({text: "PSerialNumber:"});
		                    var pSerialNumbertxt = new sap.ui.commons.TextField({editable: true,change : function(){
		                    	pSerialNumberflag=false;
								 var currentValue=this.getValue();
								 this.setValueState(sap.ui.core.ValueState.Error);
								  /* if(currentValue.length>ValidationLimits.ATA_130_PART_PART_NAME_MAX_LENGTH)
							    	   mbox("ERROR","Part Description",ValidationMessages.ATA_0044_PART_DESC_MAX_ERROR);
								   else if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
							    	   mbox("ERROR","Part Description",ValidationMessages.ATA_008_ALPHA_NUMERIC);
								   else*/ if(currentValue.charAt("0") == " ")
								   		mbox("ERROR","PSerialNumber",ValidationMessages.ATA_0016_EMPTY);
								   else
							    	   {
							       this.setValueState(sap.ui.core.ValueState.Success);
							       pSerialNumberflag=true;
							    	   }
							    	   
							  }
		                    });
					        
		                    var receivingDefectsLabel = new sap.ui.commons.Label({text: "Receiving Defects:"});
		                    var receivingDefectscombo = new sap.ui.commons.ComboBox();
		                    receivingDefectscombo.setEditable(true);
		                    receivingDefectscombo.setTooltip("Select Defects");
		                    
		                    var uomLabel = new sap.ui.commons.Label({text: "UOM:"});
					        var uomcombo = new sap.ui.commons.TextField({editable: false,change : function(){
					        	uomflag=false;
								 var currentValue=this.getValue();
								 this.setValueState(sap.ui.core.ValueState.Error);
								   if(!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
							    	   mbox("ERROR","UOM",ValidationMessages.ATA_008_ALPHA_NUMERIC);
								   else if(currentValue.charAt("0") == " ")
								   		mbox("ERROR","UOM",ValidationMessages.ATA_0016_EMPTY);
								   else
							    	   {
							       this.setValueState(sap.ui.core.ValueState.Success);
							       uomflag=true;
							    	   }
							    	   
							  }});
					       
					        var receivingQtyLabel = new sap.ui.commons.Label({text: "Receiving Quantity:"});
		                    var receivingQtytxt = new sap.ui.commons.TextField({editable: true,change : function(){
		                    	receivingQtyFlag=false;
								 var currentValue=this.getValue();
								 this.setValueState(sap.ui.core.ValueState.Error);
								   if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
							    	   mbox("ERROR","Receiving Quantity",ValidationMessages.ATA_009_NUMERIC);
							       else if(currentValue ==0 &&currentValue!=" ")
								   		mbox("ERROR","Receiving Quantity","Receiving Quantity must greater than Zero");
							       else
						    	   {
						    	   		this.setValueState(sap.ui.core.ValueState.Success);
						       			receivingQtyFlag=true;
						    	   }
							    	   
							  }});
		                    

					        var lossQtyLabel = new sap.ui.commons.Label({text: "Loss Quantity:"});
		                    var lossQtytxt = new sap.ui.commons.TextField({editable: true,change : function(){
		                    		lossQtyflag=false;
		                    		lossReasontxt.setEditable(false);
								 var currentValue=this.getValue();
								 this.setValueState(sap.ui.core.ValueState.Error);
								 if(!currentValue.match(ValidationRegex.ATA_202_NUMERIC))
									 mbox("ERROR","Loss Quantity",ValidationMessages.ATA_009_NUMERIC);
								   else if(parseInt(currentValue)>=parseInt(receivingQtytxt.getValue()))
							    	   mbox("ERROR","Loss Quantity","Loss Quantity Not Less Than Receiving Quantity");
								   else if(currentValue.charAt("0") == " ")
								   		mbox("ERROR","Loss Quantity",ValidationMessages.ATA_0016_EMPTY);
								 		
								   else
							    	   {
								       		this.setValueState(sap.ui.core.ValueState.Success);
								       		lossQtyflag=true;
								       		lossReasontxt.setEditable(true);
							       
							    	   }
							    	   
							  }
		                    });
		                    
		                    var lossDefectsLabel = new sap.ui.commons.Label({text: "Loss Reason:"});
		                    var lossDefectscombo = new sap.ui.commons.ComboBox();
		                    lossDefectscombo.setEditable(true);
		                    lossDefectscombo.setTooltip("Select Loss Reason");
		                    
		                					       
		                    var lossReasonLabel = new sap.ui.commons.Label({text: "Comment"});
		                    var lossReasontxt = new sap.ui.commons.TextArea({editable: false,change : function(){
		                    	lossQtyflag=false;
								 var currentValue=this.getValue();
								 this.setValueState(sap.ui.core.ValueState.Error);
								   if(currentValue.charAt("0") == " ")
								   		mbox("ERROR","Loss Reason",ValidationMessages.ATA_0016_EMPTY);
								   else
							    	   {
							       this.setValueState(sap.ui.core.ValueState.Success);
							       lossQtyflag=true;
							    	   }
							    	   
							  }});
		                    
		                    var passButton = new sap.ui.commons.Button({text: "Submit",press : createPartMaster});
		                    //var failButton = new sap.ui.commons.Button({text: "Fail"});
		                    
		                    var ServerResponse = new sap.ui.commons.TextView({
								design : sap.ui.commons.TextViewDesign.H5
							});
		                    
		                    // Loading Parts		                    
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
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											
												for (var i = 0; i < data.length; i++) {
													partIdCombo.addItem(new sap.ui.core.ListItem({text : data[i].PartName+ "__"+ data[i].PartRevision
												    }));
												}
												partIdCombo.setValue("");
										},
										error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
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
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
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
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
										},

									});
							
							
							function createPartMaster() {
		                    	var createJSONData = {};
		                    	var data = {};
		                    		//data.PartMasterKey    = partNumbertxt.getValue();		                    	 
		                    	    if(verifyInputField())
		                    	    	{
		                    	    var partid = partIdCombo.getValue().split("__");
		                    		data.PartNumber			 = partid[0];
		                    		data.PartRevision		 = partid[1];
		                    		data.PSerialNumber		 = pSerialNumbertxt.getValue();
		                    		data.ReceivingDefects 	 = receivingDefectscombo.getValue();
		                    		data.UOM				 = uomcombo.getValue();
		                    		data.ReceivedQuantity 	 = parseInt(receivingQtytxt.getValue());
		                    		data.LossQuantity		 = parseInt(lossQtytxt.getValue());
		                    		data.LossReason 		 = lossDefectscombo.getValue();
		                    		data.Comment 			 = lossReasontxt.getValue();
		                    		createJSONData.JSONEntityData = data;
		                    		$.ajax({	type : "POST",
		                    					url : "/AtachiNGIMES/xsds/designer/MaterialMaster.xsjs",
		                    					contentType : "application/json",
		                    					data : JSON.stringify(createJSONData),
		                    					dataType : "json",
		                    					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {console.log("Result==>",response);
		                    						ServerResponse.setText(JSON.stringify(response));
		                    						loadMaterialMaster();
		                    					},
		                    					error : function(response) 
		                    					{
		                    						
		                    						console.log("Request Failed==>",response);
		                    						if (response.responseText.indexOf('<html>') == -1)
		                    							ServerResponse.setText(JSON.stringify(response.responseText));
		                    						else
		                    							ServerResponse.setText("Invalid Service Name");
		                    					},
		                    		});
		                    	    	}
		                    	    else
		                    	    	{
		                    	    	ServerResponse.setText("Please correct the input fields.");
		                    	    	}
		                    			
		                    		
		                    }		              
							
							function loadMaterialMaster() 
							{
								var viewData = {};
								viewData.EntityName = "MaterialMaster";
								viewData.Projection = {PartNumber:true,PartRevision:true,PSerialNumber:true,ReceivingDefects:true,UOM:true,ReceivedQuantity:true,LossQuantity:true,LossReason:true,Comment:true};
								viewData.Limit =500;
								$.ajax({type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(viewData),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(datavalue) 
											{
												console.log("datavalue",datavalue);
												var materialUserModel = new sap.ui.model.json.JSONModel();
												materialUserModel.setData({rows : datavalue,materialCols : materialCols});
												materialMasterDataTable.setModel(materialUserModel);
												materialMasterDataTable.bindAggregation(
																"columns",
																"/materialCols/cols",
																function(sId,oContext) {
																	var textTV = new sap.ui.commons.TextView();
																	var bindString = oContext.getProperty("BindingAttribute");
																	return new sap.ui.table.Column(sId,
																			{	label : "{ColumnName}",template : textTV.bindText(bindString),
																				sortProperty : bindString,filterProperty : bindString
																			});
																});
												materialMasterDataTable.setVisibleRowCount(10);
												materialMasterDataTable.bindRows("/rows");

												
												
												 /*   materialUserModel.setData({
													materialCols : materialCols,
													rows : datavalue
												    });
												    
												    materialMasterDataTable.setModel(materialUserModel);
												    materialMasterDataTable.bindRows("/rows");
												    */
												    
											},
											error : function(response) 
											{
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													ServerResponse.setText(JSON.stringify(response.responseText));
												else
													ServerResponse.setText("Invalid Service Name");
											},

										});
								
								
							
							}
							function verifyInputField()
							{
								
								if(!uomflag || uomcombo.getValue() =='')
									{
									 uomcombo.setValueState(sap.ui.core.ValueState.Error);
									 mbox("ERROR","UOM",ValidationMessages.ATA_0016_EMPTY);
									 return false;
									}
								else if(!lossQtyflag || lossQtytxt.getValue()=='')
									{
									lossQtytxt.setValueState(sap.ui.core.ValueState.Error);									 
									 return false;
									}
								else if(!receivingQtyFlag || receivingDefectscombo.getValue()=='')
									{
									receivingDefectscombo.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR","Receiving Quantity",ValidationMessages.ATA_0016_EMPTY);
									return false;
									}
								else if(!pSerialNumberflag|| pSerialNumbertxt.getValue()=='')
									{
									pSerialNumbertxt.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR","Serial Number",ValidationMessages.ATA_0016_EMPTY);
									return false;
									}
							return true;
							}

							
					        layoutNew.createRow(partNumberLabel, partIdCombo);
					       // layoutNew.createRow(partRevisionLabel,partRevisiontxt);
					        layoutNew.createRow(pSerialNumberLabel, pSerialNumbertxt);
					        layoutNew.createRow(receivingDefectsLabel, receivingDefectscombo);
					        layoutNew.createRow(uomLabel, uomcombo);
					        layoutNew.createRow(receivingQtyLabel, receivingQtytxt);					        
					        layoutNew.createRow(lossQtyLabel, lossQtytxt);
					        
					        layoutNew.createRow(lossDefectsLabel, lossDefectscombo);		
					        layoutNew.createRow(lossReasonLabel, lossReasontxt,passButton);						        
					      //  layoutNew.createRow(passButton);
					        serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							serverResponseMLC.setColSpan(4);
							serverResponseMLC.addContent(ServerResponse);
							layoutNew.createRow(serverResponseMLC);
							
							serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
							serverResponseDT.setColSpan(8);
							serverResponseDT.addContent(materialMasterDataTable);
							layoutNew.createRow(serverResponseDT);
					        return layoutNew;
					    }

				});


