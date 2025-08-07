sap.ui
		.jsview(
				"app.view.FinishedGoodsSampling",
				{
					getControllerName : function() {
						return "app.view.FinishedGoodsSampling";
					},
					createContent : function(oController) {
						

						   var finishedgoodsSamplingPage = new sap.m.Page({
							     
							  	  title:"Finished Goods Sampling   ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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

							  return finishedgoodsSamplingPage;	
							  function getControls() {	
						
						
						
			
						var approveQuantityFlag = true;
						var lossQtyflag = true;
						var approvedQtyFlag = true;
						var pSerialNumberflag = true;
						var partNumberflag = true;
						var equipmentNameflag = true;

						var testResultLabel = null;
						var testResultCombo = null;
					

						var approveQuantityLabel = null;
						var approveQuantityText = null;
						var samplingPlanCombo = null;
						var testEquipmentText = null;
						var samplingSizeText = null;

						var equipmentNameText = null;
						var samplingStageText = null;
						var samplingPlanLabel = null;
						var testEquipmentLabel = null;
						var samplingSizeLabel = null;
						var samplingStageLabel = null;
						var equipmentNameLabel = null;
						var samplingPlanCombo = null;
						var receivingBatchLabel = null;
						var receivingBatchIdCombo = null;
						var productNameLabel = null;
						var productNameText = null;
						var productQuantityLabel = null;
						var productQuantityText = null;
						var finishedGoodKey = null;
						
						
						
						var vbox = new sap.m.VBox({
							items : [	
							         						productNameLabel = new sap.m.Text({text:"Product Name:"}).addStyleClass("label1"),
							         						productNameText =  new sap.m.ComboBox("ProductName",{placeholder:"Select Product Name",width:'250px',}),
								                             receivingBatchLabel = new sap.m.Text({text:" Batch Number:"}).addStyleClass("label1"),
								                             receivingBatchIdCombo	= new sap.m.ComboBox("batchNumber1",{placeholder: "Select Batch Number",width:'250px',
								                            	
								                            	}),

								                          
								                            	 productQuantityLabel = new sap.m.Text({text:"Product Quantity:"}).addStyleClass("label1"),

								         						productQuantityText = new sap.m.Input("productQuantity",{enabled:false,width:'250px'}),
								         							
								         						
								         						samplingPlanLabel =  new sap.m.Text({text:"Sampling Plan:"}).addStyleClass("label1"),

								         						samplingPlanCombo	= new sap.m.ComboBox("samplingPlan",{placeholder:"Select Sampling Plan",width:'250px',
									                            	}),    
								                             
											equipmentNameLabel = new sap.m.Text({text:"Testing Eqipment:"}).addStyleClass("label1"),
    
											equipmentNameText = new sap.m.Input({enabled:false,width:'250px'}),
											samplingSizeLabel =new sap.m.Text({text:"Sampling Quantity:"}).addStyleClass("label1"), 

											samplingSizeText =new sap.m.Input({enabled:false,width:'250px'}),

											samplingStageLabel =new sap.m.Text({text:"Sampling Stage:"}).addStyleClass("label1"), 

											samplingStageText = new sap.m.Input({enabled:false,width:'250px'}),

											

											testResultLabel = new sap.m.Text({text:"Test Result:"}).addStyleClass("label1"), 

											testResultCombo = new sap.m.ComboBox({width:'250px',
											}),         
											
											approveQuantityLabel = new sap.m.Text({text:"Approved Quantity:"}).addStyleClass("label1"),
											approveQuantityText = new sap.m.Input("approveQuantityCombo",{width:'250px',
												
												editable : true,
												
											}),
											submitButton = new sap.m.Button({text: 'Approve Product', 
						                        type: sap.m.ButtonType.Accept
						                        ,press: submitMaterial
						                      }).addStyleClass("buttonStyle"), 

										         
													         
													         panel =   new sap.m.Panel({
										                           
												                   content: [
												                      productSamplingDataTable = new sap.m.Table({
													      				    growing : true,
													      				    growingThreshold: 3,
													      				    width : "1500px",
													      				    inset : false,
													      				    mode: "SingleSelectLeft",
													      				    showUnread : true,
													      				    growingScrollToLoad : false,
													      				    selectionChange:function(oEvent) {
													      				    	
													      				    
													      				    }
													      				    }) 
												                      ],
											                             width: screen.width+"px",
											                            
											                             }),
											                             scroll = new sap.m.ScrollContainer({
										      				 				  
											                            	 width : screen.width+"px",
											                                 horizontal : true,
											                                 vertical : true,
											                                 		                            	 
										      				 					  
										      				 					}),
										      				 					scroll.addContent(productSamplingDataTable)
														
											
											
										
						      				 				  ],
									justifyContent : sap.m.FlexJustifyContent.Auto,
									alignItems : sap.m.FlexAlignItems.Center
								});
							        
						
						
						
						

						function loadBatchNumbers()
						{
							productNameText.removeAllItems();
						var viewData = {};
						viewData.EntityName = "FinishedGoodStore";
						viewData.Condition = [ {
							ColumnName : "ProductStatus",
							Value : 'OPEN'
						} ];
						viewData.Projection = {
							ProductName : true
						};

						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryDistinctService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),
									dataType : "json",
									success : function(datavalue) {
										console.log("datavalue", datavalue);

										for (var k = 0; k < datavalue.length; k++) {
											productNameText
													.addItem(new sap.ui.core.ListItem(
															{
																text : datavalue[k].ProductName
															}));

										}
										
										productNameText.fireChange();
									

									}
								});
						}

						samplingPlan();
						function samplingPlan(){

							
							var singleSamplingPlanModel = new sap.ui.model.json.JSONModel();
							var oAttributeMapData = {};
							oAttributeMapData.EntityName = "SamplingPlan";
							
							oAttributeMapData.Projection = {
									SamplingPlanName : true
								
							};
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(oAttributeMapData),
										dataType : "json",
										success : function(samplingData) {

											for (var i = 0; i < samplingData.length; i++) {
												samplingPlanCombo
  														.addItem(new sap.ui.core.ListItem(
  																{
  																	text : samplingData[i].SamplingPlanName
  																}));

  											}
											
											samplingPlanCombo.fireChange();
  											
												
									}
									
									})
						}
						
						productNameText.attachSelectionChange(function(){
							
                         		
									console.log("Inside");
									receivingBatchIdCombo.removeAllItems();
									var selectedProductName = productNameText.getValue();
									console.log(selectedProductName);
									if(selectedProductName!=''){
									var oAttributeMapData = {};
									oAttributeMapData.EntityName = "FinishedGoodStore";
									oAttributeMapData.Condition = [ {
										ColumnName : "ProductName",
										Value : selectedProductName
									}, {
										ColumnName : "ProductStatus",
										Value : 'OPEN'
									} ];
									oAttributeMapData.Projection = {
											BatchNumber : true
										
									
									};
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON
														.stringify(oAttributeMapData),
												dataType : "json",
												success : function(data) {
													

													if (data != "") {
														for (var i = 0; i < data.length; i++) {
															receivingBatchIdCombo
																	.addItem(new sap.ui.core.ListItem(
																			{
																				text : data[i].BatchNumber
																						
																			}));

														}
														
														receivingBatchIdCombo.fireChange();
														
													}

												},
												error : function(response) {
													console
															.log(
																	"Request Failed==>",
																	response);
													if (response.responseText
															.indexOf('<html>') == -1)
														sap.m.MessageToast.show(JSON
																		.stringify(response.responseText));
													else
														sap.m.MessageToast.show("Invalid Service Name");
												},
											});
									
									}else{
										receivingBatchIdCombo.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("Please select Product Name!");
									}
								});
						
						receivingBatchIdCombo.attachSelectionChange(function(){

						//	var productName = productNameText.getValue();
								
								var selectedreceivingBatch = receivingBatchIdCombo.getValue();
								
								if(selectedreceivingBatch!=''){
								var oAttributeMapData = {};
								oAttributeMapData.EntityName = "FinishedGoodStore";
								oAttributeMapData.Condition = [ {
									ColumnName : "BatchNumber",
									Value : selectedreceivingBatch
								}/*,{
									ColumnName : "ProductName",
									Value : productName
								}*/];
								oAttributeMapData.Projection = {
									
										FinishedGoodKey:true,
										Quantity:true
								};
								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(oAttributeMapData),
											dataType : "json",
											success : function(data) {
												// customerOrderText.setValue(data[0].PartNumber);
												productQuantityText
														.setValue(data[0].Quantity);
												
												finishedGoodKey = data[0].FinishedGoodKey;
												console.log("Product Key==>",
														finishedGoodKey);
												testResult();
											},
											error : function(response) {
												console
														.log(
																"Request Failed==>",
																response);
												if (response.responseText
														.indexOf('<html>') == -1)
													sap.m.MessageToast.show
															.setText(JSON
																	.stringify(response.responseText));
												else
													sap.m.MessageToast.show
															.setText("Invalid Service Name");
											},
										});
							
								}else{
									
									sap.m.MessageToast.show("please Select Batch Number!");
									customerOrderText.setValueState(sap.ui.core.ValueState.Error);
								}

                     	 });
						
						
samplingPlanCombo.attachSelectionChange(function(){
	console.log("Inside");
	var selectedSamplingPlan = samplingPlanCombo.getValue();
	console.log(selectedSamplingPlan);
	if(selectedSamplingPlan!=''){
	var singleSamplingPlanModel = new sap.ui.model.json.JSONModel();
	var oAttributeMapData = {};
	oAttributeMapData.EntityName = "SamplingPlan";
	oAttributeMapData.Condition = [ {
		ColumnName : "SamplingPlanName",
		Value : selectedSamplingPlan
	} ];
	oAttributeMapData.Projection = {
		EquipmentName : {
			EquipmentName : true
		},
		SamplingStage : true,
		RecommendedSamplingSize : true
	};
	$
			.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
				contentType : "application/json",
				data : JSON
						.stringify(oAttributeMapData),
				dataType : "json",
				success : function(data) {

					if (data != "") {
						singleSamplingPlanModel
								.setData({
									samplingplanValues : data[0]
								});

						console
								.log('singleSamplingPlanModel-'
										+ singleSamplingPlanModel
												.getJSON());
						sap.ui
								.getCore()
								.setModel(
										singleSamplingPlanModel,
										"singleSamplingPlanModel");

						equipmentNameText
								.bindValue("singleSamplingPlanModel>/samplingplanValues/EquipmentName/EquipmentName");
						samplingSizeText
								.bindValue("singleSamplingPlanModel>/samplingplanValues/RecommendedSamplingSize");
						samplingStageText
								.bindValue("singleSamplingPlanModel>/samplingplanValues/SamplingStage");

					} else {

						equipmentNameText
								.setValue("");
						samplingSizeText
								.setValue("");
						samplingStageText
								.setValue("");

					}
				},error : function(response) {
					console
					.log(
							"Request Failed==>",
							response);
			if (response.responseText
					.indexOf('<html>') == -1)
				sap.m.MessageToast.show
						(JSON
								.stringify(response.responseText));
			else
				sap.m.MessageToast.show
						("Invalid Service Name");
		},
			

});
	

}else{

sap.m.MessageToast.show("please Select SamplingPlan Name!");
samplingPlanCombo.setValueState(sap.ui.core.ValueState.Error);
}
	});
						
testResultCombo.attachSelectionChange(function(){
	
	
	

	if (testResultCombo.getValue() === "APPROVED") {
		
		
		approveQuantityLabel
				.setText("Approved Quantity:");
	
		submitButton.setText("Approve Product");
		approveQuantityText.setValue('');
		approveQuantityText.setEnabled(true);
		
	} else {
		
		approveQuantityLabel
				.setText("Rejected Quantity:");
		
		submitButton.setText("Reject Product");
		approveQuantityText.setValue(parseFloat(productQuantityText.getValue()));
		approveQuantityText.setEnabled(false);
	}
	
	
});
		
						
						
						
						
					
						function testResult(){
							testResultCombo.removeAllItems();
							var testResult_Category=["APPROVED","REJECTED"];
  							for (var index = 0; index < testResult_Category.length; index++)
								testResultCombo.addItem(new sap.ui.core.ListItem({
									text : testResult_Category[index]
								}));
  							
  							approveQuantityLabel
  							.setText("Approved Quantity:");
  				
  					submitButton.setText("Approve Product");
  					approveQuantityText.setValue('');
  					approveQuantityText.setEnabled(true);
  							testResultCombo.fireChange();
						
						
						}
						

					

						function verifyAttibuteField() {
							
							var ValidationRegex = {
  									ATA_208_INTEGER_FLOAT :/^(([0-9 ]*$)|(\d{1,3}\.(?=\d{1,3})))/
  									 
  							};
							var approvedQuantityError=approveQuantityText.getValue();
							var  productQuantityCheck=parseFloat(productQuantityText.getValue());
							var approvedQuantityCheck=parseFloat(approveQuantityText.getValue());
							
							if (!approvedQtyFlag
									|| receivingBatchIdCombo.getValue().trim() == '') {
								receivingBatchIdCombo
										.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty!.");	
								return false;
							}
							
						
							if (!approvedQtyFlag
									|| samplingPlanCombo.getValue().trim() == '') {
								samplingPlanCombo.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty!.");	
								return false;
							}
							
							if (!approvedQtyFlag
									|| testResultCombo.getValue().trim() == '') {
								testResultCombo	.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty!.");	
								return false;
							}
							if (!approvedQtyFlag
									|| approveQuantityText.getValue().trim() == ''||approveQuantityText.getValue()==0) {
								approveQuantityText	.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty or Zero!.");	
								return false;
							}
							if (approvedQuantityCheck>productQuantityCheck) {
								approveQuantityText.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("Lessthan or Equal to Product Quantity");
								return false;
							}
							
							
							
							
							else if (!approvedQuantityError
										.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
									approveQuantityText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Enter float OR integer value.");
									return false;
								}
						
					
				
					testResultCombo.setValueState(sap.ui.core.ValueState.None);
					samplingPlanCombo.setValueState(sap.ui.core.ValueState.None);			
								
					receivingBatchIdCombo.setValueState(sap.ui.core.ValueState.None);			
					approveQuantityText.setValueState(sap.ui.core.ValueState.None);		
					
					
					return true;
					}

						function submitMaterial() {

							var createJSONData = {};
							var data = {};

							if (verifyAttibuteField()) {
								var  productQtyCheck=parseFloat(productQuantityText.getValue());
								var approvedQtyCheck=parseFloat(approveQuantityText.getValue());
								var rejectedQtyCheck= productQtyCheck-approvedQtyCheck;
								data.RejectedQtyCheck=rejectedQtyCheck;

								data.RejectedQuantity = parseFloat(approveQuantityText
										.getValue());
								data.SampledQuantity = parseFloat(samplingSizeText
										.getValue());
								data.ApprovedQuantity = parseFloat(approveQuantityText
										.getValue());
								/*data.ReSampleDate = new Date(retestDateText
										.getValue());*/
								data.ApprovedBy = sessionUserId;
								data.ProductStatus = testResultCombo.getSelectedItem().getText();

								createJSONData.EntityName = "FinishedGoodStore";
								createJSONData.JSONEntityData = data;
								createJSONData.KeyData = {
										FinishedGoodKey : finishedGoodKey
								};
								ENTITY_BASED_KEY = createJSONData.KeyData;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/FinishedGoodsSamplingUpdate.xsjs",

											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",

											success : function(response) {
												console.log("Result==>",
														response);
												loadMaterialMaster();

												sap.m.MessageToast.show(JSON
														.stringify(response));
												productNameText.removeAllItems();
												receivingBatchIdCombo.removeAllItems();
												loadBatchNumbers();

											}

										});
							}

						}
						
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Batch Number"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Customer OrderNumber"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Customer Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Product Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
						 
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Quantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Price"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						     
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Delivery Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
					
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Shipping Remarks"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "60%",
							      })); 	
						productSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Shipping Instruction"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
						      
						productSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "CreatedBy"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 	
						      
					
					
						 productSamplingTemplate = new sap.m.ColumnListItem({
					    		type : "Navigation",
					    		unread : false,
					    		vAlign : "Middle",
					    		cells : [
					    		         new sap.m.Text({
					    		        	 text : "{BatchNumber}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{CustomerOrderNumber}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{CustomerName}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{ProductName}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{Quantity}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{Price}",
					    		        	 wrapping : false
					    		         }), new sap.m.Text({
					    		        	 text : "{DeliveryDate}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{ShippingRemarks}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{ShippingInstruction}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{CreatedBy}",
					    		        	 wrapping : false
					    		         })
					    		         ]
					    	});
						
						 loadMaterialMaster();
						 var materialCols = {
									"cols" : [  {
										"ColumnName" : "Batch Number",
										"BindingAttribute" : "BatchNumber"
									},{
										"ColumnName" : "Customer OrderNumber",
										"BindingAttribute" : "CustomerOrderNumber"
									}, {
										"ColumnName" : "Customer Name",
										"BindingAttribute" : "CustomerName"
									}, {
										"ColumnName" : "Product Name",
										"BindingAttribute" : "ProductName"
									}, {
										"ColumnName" : "Quantity",
										"BindingAttribute" : "Quantity"
									}, {
										"ColumnName" : "Price",
										"BindingAttribute" : "Price"
									}, {
										"ColumnName" : "Delivery Date",
										"BindingAttribute" : "DeliveryDate"
									}, {
										"ColumnName" : "Shipping Remarks",
										"BindingAttribute" : "ShippingRemarks"
									}, {
										"ColumnName" : "Shipping Instruction",
										"BindingAttribute" : "ShippingInstruction"
									}, {
										"ColumnName" : "CreatedBy",
										"BindingAttribute" : "CreatedBy"
									}, 

									]
								};

						function loadMaterialMaster() {
							var viewData = {};
							viewData.EntityName = "FinishedGoodStore";
							viewData.Condition = [
													{
														ColumnName : "ProductStatus",
														Value : "OPEN"
													}];
							viewData.Projection={BatchNumber:true,CustomerOrderNumber:true,CustomerName:true,
									   			ProductName:true,Quantity:true,Price:true,DeliveryDate:true,
									   			ShippingRemarks:true,ShippingInstruction:true,CreatedBy:true};
							viewData.Limit = 500;
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										success : function(datavalue) {
											console.log("datavalue", datavalue);

											var productSamplingModel = new sap.ui.model.json.JSONModel();
											productSamplingModel.setData({
												contextRows : datavalue
												
											});
											productSamplingDataTable
													.setModel(productSamplingModel);
											productSamplingDataTable.bindAggregation("items", { path: "/contextRows", template : productSamplingTemplate});
						      				
										}

									});

						}
						loadBatchNumbers();
						
					 	return vbox;
						
						}
						
						
					}

				});
