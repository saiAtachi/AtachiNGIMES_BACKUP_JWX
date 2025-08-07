sap.ui
		.jsview(
				"app.view.ReceivingMaterialSampling",
				{
					getControllerName : function() {
						return "app.view.ReceivingMaterialSampling";
					},
					createContent : function(oController) {
						
						
						   var materialReceivingSamplingPage = new sap.m.Page({
							     
							  	  title:"Receiving Material Sampling   ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
							      content: [getControls()]
							        }).addStyleClass("BackgroundStyle");
							   // createPartMaster 

							  return materialReceivingSamplingPage;	
							  function getControls() {	
						
						
						
					
				
								  
								  
						var materialSamplingDataTable=null;		  
						var materialReceivingTemplate=null;

						var approveQuantityFlag = true;
						var lossQtyflag = true;
						var approvedQtyFlag = true;
						var pSerialNumberflag = true;
						var partNumberflag = true;
						var equipmentNameflag = true;

						var testResultLabel = null;
						var testResultCombo = null;
						var retestDateText = null;
						var retestDateLabel = null;
						var submitButton=null;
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
						var partNumberLabel = null;
						var partnumberText = null;
						var receivedsizeLabel = null;
						var receivedquantityText = null;
						var partmasterKey = null;
						var pullToRefresh=null;
						var vbox = new sap.m.VBox({
							items : [
							        pullToRefresh=new sap.m.PullToRefresh("pullToRefresh",{
								
								 refresh: function(){
									 pullToRefresh.hide();
									 receivingBatchIdCombo.setValue("");
									 partnumberText.setValue("");
									 receivedquantityText.setValue("");
									 samplingPlanCombo.setValue("");
									 equipmentNameText.setValue("");
									 samplingSizeText.setValue("");
									 samplingStageText.setValue("");
									 testResultCombo.setValue("");
									 retestDateText.setValue("");
									 approveQuantityText.setValue("");
									
									 loadMaterialSampling();
									 samplingPlan();
									 loadBatchNumbers();
								
						
								 }  
									    }),

receivingBatchLabel = new sap.m.Text({text:" Receiving Batch #:"}).addStyleClass("label1"),
receivingBatchIdCombo	= new sap.m.ComboBox("batchNumber",{placeholder: "Select Receiving Batch #",width:'250px',}),

	
	
	partNumberLabel = new sap.m.Text({text:"Part Number:"}).addStyleClass("label1"),
	partnumberText	= new sap.m.ComboBox("partNumber",{placeholder:"Select Part Number",width:'250px',
		
	
	
	
	}),
	
		receivedsizeLabel = new sap.m.Text({text:"Receiving Quantity:"}).addStyleClass("label1"),
		receivedquantityText	= new sap.m.Input("receivedQuantity",{enabled:false,width:'250px'}),
		
		samplingPlanLabel = new sap.m.Text({text:"Sampling Plan:"}).addStyleClass("label1"),
		samplingPlanCombo	= new sap.m.ComboBox("samplingPlanName",{width:'250px',	}),
					
		equipmentNameLabel = new sap.m.Text({text:"Testing Equipment:"}).addStyleClass("label1"),
		equipmentNameText	= new sap.m.Input({enabled:false,width:'250px'}),	
		samplingSizeLabel = new sap.m.Text({text:"Sampling Quantity:"}).addStyleClass("label1"),
		samplingSizeText	= new sap.m.Input({enabled:false,width:'250px'}),	
		samplingStageLabel = new sap.m.Text({text:"Sampling Stage:"}).addStyleClass("label1"),
		samplingStageText	= new sap.m.Input({enabled:false,width:'250px'}),	
		
		testResultLabel = new sap.m.Text({text:"Test Result:"}).addStyleClass("label1"),
		testResultCombo	=  new sap.m.Select({width:'250px',}),
		
	retestDateLabel = new sap.m.Text({text:"ReTest Date:"}).addStyleClass("label1"),

	
		retestDateText =
			new sap.m.DateTimeInput({type : sap.m.DateTimeInputType.Date})

 ,
		
		approveQuantityLabel = new sap.m.Text({text:"Approved Quantity:"}).addStyleClass("label1"),
		
		approveQuantityText	= new sap.m.Input("approveQuantityText",{width:'250px',
				
					editable : true,
					
				}),
				
				submitButton = new sap.m.Button({text: 'Approve Material', 
                        type: sap.m.ButtonType.Accept
                        ,press: submitMaterial
                      }).addStyleClass("buttonStyle"), 

				         
							         
							         panel =   new sap.m.Panel({
				                           
						                   content: [
						                      materialSamplingDataTable = new sap.m.Table({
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
				      				 					scroll.addContent(materialSamplingDataTable),
								
				      				 				  ],
							justifyContent : sap.m.FlexJustifyContent.Start,
							alignItems : sap.m.FlexAlignItems.Center
						});
						
						
						 
						
						  retestDateText.setModel(oModel);

							
							

						receivingBatchIdCombo.attachSelectionChange(function(){
							
						
							var selectedreceivingBatch = receivingBatchIdCombo.getSelectedItem().getText();
							console.log(selectedreceivingBatch);
							var oAttributeMapData = {};
							oAttributeMapData.EntityName = "MaterialMaster";
							oAttributeMapData.Condition = [ {
								ColumnName : "BatchNumber",
								Value : selectedreceivingBatch
							}, {
								ColumnName : "QCStatus",
								Value : 'OPEN'
							} ];
							oAttributeMapData.Projection = {
								PartNumber : true,
								PartRevision : true,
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
											partnumberText.removeAllItems();
											if (data != "") {
												
												for (var i = 0; i < data.length; i++) {
																			
													partnumberText.addItem(new sap.ui.core.ListItem({text :data[i].PartNumber
														+ "__"
														+ data[i].PartRevision}));
												}
												partnumberText.fireChange();
												
												
												
											}

										},
										error : function(response) {
											sap.m.MessageToast.show("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										}
									
									})
									});
						
						
						
						
						partnumberText.attachSelectionChange(function(){
							
							//var selectedPartNumber = partnumberText.getSelectedItem().getText();
						var selectedreceivingBatch = receivingBatchIdCombo.getValue();
						var tempArray = [];
						tempArray = partnumberText.getValue().split("__");

						var oAttributeMapData = {};
						oAttributeMapData.EntityName = "MaterialMaster";
						oAttributeMapData.Condition = [ {
							ColumnName : "BatchNumber",
							Value : selectedreceivingBatch
						},{
							ColumnName : "PartNumber",
							Value : tempArray[0]
						}, {
							ColumnName : "PartRevision",
							Value : tempArray[1]
						} ];
						oAttributeMapData.Projection = {
							ReceivedQuantity : true,
							PartMasterKey : true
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
										receivedquantityText.setValue('');
										
										
										receivedquantityText.setValue(data[0].ReceivedQuantity);
										partmasterKey = data[0].PartMasterKey;
										console.log("Part Key==>",partmasterKey);
								
									 },
										error : function(response) {
											sap.m.MessageToast.show("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},
								})
								});
						
						
						
						
						samplingPlanCombo.attachSelectionChange(function(){
							
							console.log("Inside");
							var selectedSamplingPlan = samplingPlanCombo.getValue();
							console.log(selectedSamplingPlan);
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
										
									},
									error : function(response) {
										sap.m.MessageToast.show("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											sap.m.MessageToast.show(JSON.stringify(response.responseText));
										else
											sap.m.MessageToast.show("Invalid Service Name");
									}
									
									})
							
							
						});
						
											
						
						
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
						
						
						
						testResultCombo.attachChange(function(){
						
							
							

							if (testResultCombo.getSelectedItem().getText() === "APPROVED") {
								
								retestDateLabel.setText("ReTest Date:")
								retestDateText.setEnabled(true);
								approveQuantityLabel.setText("Approved Quantity:");
								approveQuantityFlag = false;
								submitButton.setText("Approve Material");
								retestDateText.setEnabled(true);
								approveQuantityText.setEnabled(true);
								approveQuantityText.setValue('');
								
							} else {
								approveQuantityFlag = true;
								retestDateLabel.setText("Rejected date :")
								approveQuantityLabel.setText("Rejected Quantity:");
								submitButton.setText("Rejected Material");
								retestDateText.setEnabled(false);
								approveQuantityText.setValue(parseFloat(receivedquantityText.getValue()));
								approveQuantityText.setEnabled(false);}
							
						});
						
						
						
						loadMaterialSampling();
						loadBatchNumbers();
						testResult();
						function testResult(){
							var testResult_Category=["APPROVED","REJECTED"];
  							for (var index = 0; index < testResult_Category.length; index++)
								testResultCombo.addItem(new sap.ui.core.ListItem({
									text : testResult_Category[index]
								}));
  							
						}
  						 function loadBatchNumbers()
  							{
  							
  						
  							var viewData = {};
  							viewData.EntityName = "MaterialMaster";
  							viewData.Condition = [ {
  								ColumnName : "QCStatus",
  								Value : 'OPEN'
  							} ];
  							viewData.Projection = {
  								BatchNumber : true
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
  											receivingBatchIdCombo.removeAllItems();
  											
  											
  											for (var k = 0; k < datavalue.length; k++) {
  												receivingBatchIdCombo
  														.addItem(new sap.ui.core.ListItem(
  																{
  																	text : datavalue[k].BatchNumber
  																}));

  											}
  											receivingBatchIdCombo.fireChange();
  											

  										}
  									});
  							}
						
  						 
  						 var todayDate = new Date();

						  todayDate.setDate(todayDate.getDate());
					
						  var data = {
								  "dateValid" : new Date()

								  };
						  
						  var oModel = new sap.ui.model.json.JSONModel();

						  oModel.setData(data);

						  //Validation

						  retestDateText.attachValidationError(function(oEvent) {

						  var oElement = oEvent.getParameter("element");

						  console.log(oElement);
						  sap.m.MessageToast.show("Wrong");
						
						  retestDateText.setValueState(sap.ui.core.ValueState.Error);
						   oElement.setValueState("Error");

						  }

						  );

						  retestDateText.attachValidationSuccess(function(oEvent) {

						  var oElement = oEvent.getParameter("element");

						  console.log(oElement);
						  retestDateText.setValueState(sap.ui.core.ValueState.Success);
							sap.m.MessageToast.show("Success");

						  oElement.setValueState("None");

						  });

  						
  						 
  					
						
  						function checkValues(){
  							
  							var ValidationRegex = {
  									ATA_208_INTEGER_FLOAT :/^((\d+$)|(\d{1,10}\.(?=\d{1,5})))/
  									
  									 
  							};
  							var currentdate = new Date();
  							 							
  							var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  							                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  							                ];
  							console.log("currentdate-",currentdate);
  							var month = monthNames[currentdate.getMonth()];
  							var month = [currentdate.getMonth()+1];
  							var day = currentdate.getDate();
  							var year = currentdate.getYear();
  							var ParseYear = year - 100;
  							console.log("year-",ParseYear);
  							var date = month+'/'+day+'/'+ParseYear;
  							var selecteddate = retestDateText.getValue();
  							console.log("selecteddate-",selecteddate);
  							var currentDate = new Date(date); 
  						    var newdate = new Date(selecteddate);
  						 
  							
  							
  							
  						    var receivedQty=parseFloat(receivedquantityText.getValue());
							var approvedQty=parseFloat(approveQuantityText.getValue());

  							var approvedQuantityError=approveQuantityText.getValue();
  							var samplingSizeError=samplingSizeText.getValue();
  							var approveQTY = approveQuantityText.getValue();
  							console.log("approveQTY",approveQTY);
  							var receiveQTY = receivedquantityText.getValue();
  							console.log("receiveQTY",receiveQTY);
  							if (!approvedQtyFlag
										|| receivedquantityText.getValue().trim() == '') {
  								
  								receivedquantityText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Select Part Number!");
									return false;
								}
  							
  							else if (!approvedQtyFlag
										|| equipmentNameText.getValue().trim() == '') {
  							
									equipmentNameText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Select SamplingPlan Name");
									return false;
								}else if (!approvedQtyFlag
										|| samplingSizeText.getValue().trim() == '') {
								
									samplingSizeText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Select SamplingPlan Name");
									return false;
								}
  							
								
  							else if (!approvedQtyFlag
									|| samplingStageText.getValue().trim() == '') {
  								
  								samplingStageText
										.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("Select SamplingPlan Name");
								return false;
							}
  							if (approveQuantityText.getValue().trim() == 0||approveQuantityText.getValue().trim() == "") {
								approveQuantityText
								.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("Approved Quantity should not be zero or empty !");
						return false;
					} 	
  							if (!approvedQuantityError
										.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
									approveQuantityText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("This field must be float OR integer value.");
									return false;
								}
								else if (newdate < currentDate || newdate == currentDate)
							{
									sap.m.MessageToast.show("Invalid Retest Date.");
								return false;
							}
							if (approvedQty>receivedQty ) {
									approveQuantityText
									.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Approve Quantity should be Less or Equal to Receiving Quantity.");
								return false;
							}
						
							if (testResultCombo.getSelectedItem().getText() === "APPROVED") {
								if (!approvedQtyFlag
										|| retestDateText.getValue().trim() == '') {
									retestDateText
											.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Please select valid Date!");
									return false;
								}
  							
  							
								else if (!approvedQtyFlag
  										|| approveQuantityText.getValue().trim() == '') {
  									approveQuantityText
  											.setValueState(sap.ui.core.ValueState.Error);
  									sap.m.MessageToast.show("This field should not be empty !.");
  									return false;
  								}
							}
  							
  							
  							receivedquantityText.setValueState(sap.ui.core.ValueState.Success);
  							samplingSizeText.setValueState(sap.ui.core.ValueState.Success);	
  							samplingStageText.setValueState(sap.ui.core.ValueState.Success);
  							approveQuantityText.setValueState(sap.ui.core.ValueState.Success);
  							retestDateText.setValueState(sap.ui.core.ValueState.Success);
  								return true;
  							}
  						
						
						
						
						

						function submitMaterial() {

						
							
							var createJSONData = {};
							var data = {};

							if(checkValues()){
								var rejectedQtyCheck= (parseFloat(receivedquantityText.getValue()))-(parseFloat(approveQuantityText
										.getValue()));
								data.RejectedQtyCheck=rejectedQtyCheck;
								data.RejectedQuantity = parseFloat(approveQuantityText
										.getValue());
								data.SampledQuantity = parseFloat(samplingSizeText
										.getValue());
								data.ApprovedQuantity = parseFloat(approveQuantityText
										.getValue());
								data.ReSampleDate = new Date(retestDateText
										.getValue());
								data.ApprovedBy = sessionUserId;
								data.QCStatus = testResultCombo.getSelectedItem().getText();

								createJSONData.EntityName = "MaterialMaster";
								createJSONData.JSONEntityData = data;
								createJSONData.KeyData = {
									PartMasterKey : partmasterKey
								};
								ENTITY_BASED_KEY = createJSONData.KeyData;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/MaterialMasterUpdate.xsjs",

											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",

											success : function(response) {
												console.log("Result==>",response);
												sap.m.MessageToast.show("Receiving Material Sampling Updated Successfully");
												loadMaterialSampling();
												receivingBatchIdCombo.removeAllItems();
												partnumberText.removeAllItems();
												
												receivedquantityText.setValue('');
												approveQuantityText.setValue('');
												loadBatchNumbers();
											

											}

										});
						

						}}

						
						
						
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Part Number"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Part Revision"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "PO Number"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "RB Number"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
						 
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "QCStatus"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "UOM"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						     
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ReceivedQuantity"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
					
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Recieved Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "60%",
							      })); 	
						materialSamplingDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Manufactured Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
						      
						materialSamplingDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Expiry Date"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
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
					    		        	 text: "{PONumber}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{BatchNumber}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{QCStatus}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{UOM}",
					    		        	 wrapping : false
					    		         }), new sap.m.Text({
					    		        	 text : "{ReceivedQuantity}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{RecievedDate}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{ManufacturedDate}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{ExpiryDate}",
					    		        	 wrapping : false
					    		         })
					    		         ]
					    	});
						
					
						function loadMaterialSampling() {
							var viewData = {};
							viewData.EntityName = "MaterialMaster";
							viewData.Condition = [
													{
														ColumnName : "QCStatus",
														Value : "OPEN"
													}];
							
							viewData.Projection={PartNumber:true,PartRevision:true,PONumber:true,BatchNumber:true
							,QCStatus:true,UOM:true,ReceivedQuantity:true,
							RecievedDate:true,ManufacturedDate:true,ExpiryDate:true
							};
							viewData.Limit = 500;
							
							
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										success : function(datavalue) {
											console.log("datavalue", JSON.stringify(datavalue));
											
											
											var materialUserModel=new sap.ui.model.json.JSONModel();
											
											
											materialUserModel.setData({contextRows: datavalue});
											materialSamplingDataTable.setModel(materialUserModel);
											materialSamplingDataTable.bindAggregation("items", { path: "/contextRows", template : materialReceivingTemplate});
						      				
										

										}

									});

						}
					
						
					return vbox;
					}
			  }
			});
