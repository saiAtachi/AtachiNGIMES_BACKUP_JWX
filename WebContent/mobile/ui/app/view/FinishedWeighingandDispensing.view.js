					var partNumberGlobal = null;
					var bomGlobal = null;
					var finishedWeighingId = null;
					//var finishedWeighingId = null;
					arraybatch = [];
					sap.ui.jsview(
									"app.view.FinishedWeighingandDispensing",
									{

										getControllerName : function() {
											return "app.view.FinishedWeighingandDispensing";
										},

										createContent : function(oController) {
											
											 var WeighingandDispensingPage = new sap.m.Page({
											      
											      title:"Finished Weighing and  Dispensing ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
											      

											  return WeighingandDispensingPage;
											  function getControls() {
													var vbox = new sap.m.VBox({
														items : [
															  
																batchNoLabel = new sap.m.Text({text:"BatchNo:"}).addStyleClass("label1"),
																batchNoText	= new sap.m.ComboBox({width:'250px',placeholder:"Enter Batch Number",
																	liveChange:function(){
																		onChangeBatchNo();
																		}		
																	}),createweighing= new sap.m.Button({type: sap.m.ButtonType.Emphasized,
																	text : 'Create Weighing&Dispensing',enabled:true,width:'250px',press:createweighingandDispensing
																	}).addStyleClass("buttonStyle"),
																	bomNameLabel = new sap.m.Text({text:"BomName:"}).addStyleClass("label1"),
																	bomNameCombo = new sap.m.ComboBox({width:'250px'}),												
																	partNameLabel = new sap.m.Text({text : "ProductName:"}).addStyleClass("label1"),
																	partNameCombo = new sap.m.ComboBox({width:'250px',editable : true
																	}),/*,partBatchLabel = new  sap.m.Text({text : "Part Batch No:"}).addStyleClass("label1"),
																	partBatchCombo = new sap.m.ComboBox({width : '250px',
																		editable : true}),
																		batchQtyLabel = new sap.m.Text({
																			text : "BatchQty:"
																		}).addStyleClass("label1"),
																		batchQtyText = new sap.m.Input({width : '250px',
																			enabled : false
																		}),*/
																		plannedQtyLabel = new sap.m.Text({text:"PlannedQty:"}).addStyleClass("label1"),
																		plannedQtyText  = new sap.m.Input({
																			width : '250px',
																			enabled : false
																		}),
																		weighedQtyLabel = new sap.m.Text({text:"WeighedQty:"}).addStyleClass("label1"),
																		weighedQtyTF= new sap.m.Input({
																			width : '250px'
																		}),
																	equipmentNameLabel = new sap.m.Text({text:"EquipmentName:"}).addStyleClass("label1"),
																	equipmentNameCombo = new sap.m.Select({width:'250px'}),
																	operatorNameLabel = new sap.m.Text({text:"OperatorName:"}).addStyleClass("label1"),
																	operatorNameTF = new sap.m.Input({
																		width : '250px',
																		enabled : false
																	}),
																ingredientLabel = new sap.m.Text({text:"Ingredient:"}).addStyleClass("label1"),
																ingredientTF= new sap.m.Input({
																	width : '250px'
																}),
																
																approve = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
																	text : 'Add Weighing',enabled:false,press : addApproval
																}).addStyleClass("buttonStyle"),
															/*
																printBatch = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
																	text : 'Print Batch',editable:false,press:addPrintContents
																}).addStyleClass("buttonStyle"),*/
															
																addWeighing = new sap.m.Button({type: sap.m.ButtonType.Emphasized,
																	text : 'Approve',enabled:false,press:addweight
																}).addStyleClass("buttonStyle"),
																
																	 panel =   new sap.m.Panel({
												                           content: [
												                      weighingTable = new sap.m.Table({
													      				    growing : true,
													      				    growingThreshold: 3,
													      				    width: "800px",
													      				    inset : false,
													      				    mode: "SingleSelectLeft",
													      				    showUnread : true,
													      				    growingScrollToLoad : false,
													      				    selectionChange:function(oEvent) {}
													      				    })   
												                      ],
											                             width: "400px",
											                            
											                             }),
											                             scroll = new sap.m.ScrollContainer({
										      				 				  
											                            	 width : "400px",
											                                 horizontal : true,
											                                 vertical : true,						                                 		                            	 
										      				 					  
										      				 					}),
										      				 					scroll.addContent(weighingTable),
																],
														justifyContent : sap.m.FlexJustifyContent.Start,
														alignItems : sap.m.FlexAlignItems.Center
													});
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "BatchNo"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "BomName"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "ProductName"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "IngredientName"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "RecommendedWeight"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "ActualWeight"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "EquipmentName"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													
													weighingTable.addColumn(new sap.m.Column({
													      header: new sap.m.Label({text: "OperatorName"}).addStyleClass("sapMListTbl sapMLabel"),
													      hAlign : "Left",
													      popinDisplay : "Inline",
													      minScreenWidth : "XXSmall",
													      width : "40%",
													      })); 
													
													WeighingTemplate = new sap.m.ColumnListItem({
														type : "Navigation",
														unread : false,
														vAlign : "Middle",
														cells : [ new sap.m.Text({
															text : "{BatchNo}",
															wrapping : false
														}), new sap.m.Text({
															text : "{BomKey/BomName}",
															wrapping : false
														}), new sap.m.Text({
															text : "{PartKey/PartName}",
															wrapping : false
														}), new sap.m.Text({
															text : "{IngredientName}",
															wrapping : false
														}), new sap.m.Text({
															text : "{RecommendedWeight}",
															wrapping : false
														}), 
														new sap.m.Text({
															text : "{ActualWeight}",
															wrapping : false
														}),
														new sap.m.Text({
															text : "{EquipmentName}",
															wrapping : false
														}),
														new sap.m.Text({
															text : "{Status}",
															wrapping : false
														}),
														new sap.m.Text({
															text : "{ContextId/EmployeeName}",
															wrapping : false
														})
														]
													});
													WEIGHING_PROJECTION = {
															FinishedWeighingId : true,
															BatchNo : true,
															BomKey : {
																BomName : true,
																BomRevision : true
															},
															ContextId : {
																EmployeeName : true
															},
															PartKey : {
																PartName : true,
																PartRevision : true
															},
															Status : true,
															EquipmentName : true,
															ActualWeight : true,
															RecommendedWeight : true,
															IngredientName : true
														};
													function createweighingandDispensing() 
													{
														addWeighing.setEnabled(true);
														createweighing.setEnabled(false);
														if (batchNoText.getValue() != null && batchNoText.getValue() != '') 
														{
															var weighingData = {};
															var createJSONData = {};
															weighingData.ContextId = CONTEXT_OBJECT.ContextId;
															weighingData.batchNo = batchNoText.getValue();
															weighingData.bomName = bomNameCombo.getValue();
															weighingData.contentValue = "NEW";
															weighingData.LotQuantity = lotQuantity;
															createJSONData.JSONEntityData = weighingData;

															$.ajax({
																		type : "POST",
																		url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedWeighing.xsjs",
																		contentType : "application/json",
																		data : JSON
																				.stringify(createJSONData),
																		dataType : "json",
																		success : function(data) {
																			createweighing.setEnabled(false);
																			sap.m.MessageToast.show(data);
																			onitDataLoad();
																		}
																	});
														} else {
															sap.m.MessageToast.show("Please Enter the Batch No");
														}
													}
													
													operatorNameTF.setValue(CONTEXT_OBJECT.EmployeeName);
													onitDataLoad();
													onInitLoad();
													onitBatchLoad();
													
													function onitBatchLoad() {
														createweighing.setEnabled(false);
														var operationName = CONTEXT_OBJECT.OperationName;
														var onChangeLoad = {};
														onChangeLoad.EntityName = "RuntimeUnitStatus";
														onChangeLoad.Match = {/*
																				 * UnitKey:{UnitNumber
																				 * :batchNo},
																				 */
															Status : "UNIT_FINISHED"
														};
														onChangeLoad.Condition = [ {
															ColumnName : "CurrentOperationName",
															Value : operationName
														} ];
														onChangeLoad.Projection = {
															UnitKey : {
																UnitNumber : true

															}
														};
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																	contentType : "application/json",
																	data : JSON.stringify(onChangeLoad),
																	dataType : "json",
																	success : function(returnValue) {
																		// createweighing.setEnabled(false);
																		// console.log("sample",equip);
																		var batchTemplate = new sap.ui.core.ListItem(
																				{
																					text : "{batchFromPath>UnitKey/UnitNumber}"
																				});

																		var batchModel = new sap.ui.model.json.JSONModel();
																		batchModel.setData({
																			batchPathRows : returnValue
																		});
																		sap.ui.getCore()
																				.setModel(batchModel,
																						"batchFromPath");
																		batchNoText
																				.bindItems(
																						"batchFromPath>/batchPathRows",
																						batchTemplate);

																		if (returnValue != null
																				&& returnValue.length > 0) {
																			try {
																				batchNoText
																						.setValue(returnValue[0].UnitKey.UnitNumber);
																				batchNoText.fireChange();
																			} catch (e) {
																				console.log("from", e);
																			}

																		}

																	}
																});
													}
													function onInitLoad()
													{
															 var equiLoad = {};											
															 equiLoad.EntityName  = "Equipment";
															 equiLoad.Projection  = {EquipmentName:true};
															 $.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
																	contentType : "application/json",
																	data : JSON.stringify(equiLoad),dataType : "json",
																	success : function(equip)
																	{ 	
																		console.log("sample",equip);							
																		var equipmentTemplate = new sap.ui.core.ListItem({text : "{equipmentFromPath>EquipmentName}"});
																		
																		var equipmentModel = new sap.ui.model.json.JSONModel();
																		equipmentModel.setData({equipmentPathRows : equip});
																		sap.ui.getCore().setModel(equipmentModel,"equipmentFromPath");
																		equipmentNameCombo.bindItems("equipmentFromPath>/equipmentPathRows",equipmentTemplate);
																		
																		/*
																		
																		for(var i=0;i<equip.length;i++)
																			bomNameCombo.addItem(new sap.ui.core.ListItem(
																					{
																						text : equip[i].EquipmentName+"__"+equip[i].EquipmentName
																					}));
																			
																			if (equip != null && equip.length > 0) {
																					bomNameCombo.setSelectedItem(new sap.ui.core.ListItem(
																							{
																								text : equip[0].EquipmentName
																							}));																
																					bomNameCombo.fireChange();
																		
																			}*/
																		
															        },error : function(response) 
															        {
																	console.log("Request Failed==>",response);
																	if (response.responseText.indexOf('<html>') == -1)
																		sap.m.MessageToast.show(JSON.stringify(response.responseText));
																	else
																		sap.m.MessageToast.show("Invalid Service Name");
																
													           }
													});
													}
													
													function onChangeBatchNo()
													{
														 var batchNo   		 = batchNoText.getValue();
														 var operationName   = CONTEXT_OBJECT.OperationName;
														 if(batchNo!=null && batchNo!='')
														 {
															     bomNameCombo.rmoveAllItems();
														         var oneChangeLoad = {};											
																 onChangeLoad.EntityName   = "RuntimeUnitStatus";
																 onChangeLoad.Match        = {UnitKey:{UnitNumber :batchNo},Status:"UNIT_FINISHED"};
																 onChangeLoad.Condition    = [{ColumnName : "CurrentOperationName",Value : operationName}];
																 onChangeLoad.Projection   = {UnitKey:{OrderItemObj:{BomKey:{BomName:true,BomRevision:true}}}};
																 $.ajax({
																		type : "POST",
																		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																		contentType : "application/json",
																		data : JSON.stringify(onChangeLoad),dataType : "json",
																		success : function(returnValue)
																        {
																			
																			//console.log("sample",equip);							
																			//var bomTemplate = new sap.ui.core.ListItem({text : "{bomFromPath>UnitKey/OrderItemObj/BomKey/BomName}"+"__"+"{bomFromPath>UnitKey/OrderItemObj/BomKey/BomRevision}"});
																			for(var i=0;i<returnValue.length;i++)
																			bomNameCombo.addItem(new sap.ui.core.ListItem(
																					{
																						text : returnValue[i].UnitKey.OrderItemObj.BomKey.BomName+"__"+returnValue[i].UnitKey.OrderItemObj.BomKey.BomRevision
																					}));
																			
																			/*var bomModel = new sap.ui.model.json.JSONModel();
																			bomModel.setData({bomPathRows : returnValue});
																			sap.ui.getCore().setModel(bomModel,"bomFromPath");
																			bomNameCombo.bindItems("bomFromPath>/bomPathRows",bomTemplate);*/
																			
																			if (returnValue != null && returnValue.length > 0) {
																				/*try {*/
																					console.log("ss"+returnValue[0].UnitKey.OrderItemObj.BomKey.BomName+"__"+returnValue[0].UnitKey.OrderItemObj.BomKey.BomRevision);
																					
																					bomNameCombo.setSelectedItem(new sap.ui.core.ListItem(
																							{
																								text : returnValue[0].UnitKey.OrderItemObj.BomKey.BomName+"__"+returnValue[0].UnitKey.OrderItemObj.BomKey.BomRevision
																							}));
																					
																					bomNameCombo.fireChange(/*bomNameCombo.getSelectedItem().getText()*/);
																				/*} catch (e)
																				{
																					console.log("from", e);
																				}*/

																			}
																			
																        },error : function(response) 
																        {
																		console.log("Request Failed==>",response);
																		if (response.responseText.indexOf('<html>') == -1)
																			sap.m.MessageToast.show(JSON.stringify(response.responseText));
																		else
																			sap.m.MessageToast.show("Invalid Service Name");
																	
														           }
														          });
														 }
														 else
															 {
															      sap.m.MessageToast.show("Please Enter the Batch Number");
															 }
												
													}
													
													function onitDataLoad()
													{
														var weighingModel = new sap.ui.model.json.JSONModel();
														var equiLoad = {};											
														 equiLoad.EntityName  = "FinishedWeighing";
														 equiLoad.Projection  = WEIGHING_PROJECTION;
														 $.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
																contentType : "application/json",
																data : JSON.stringify(equiLoad),dataType : "json",
																success : function(equip)
																{ 	
																	
																	weighingModel
																			.setData({
																				weighingPathRows : equip
																			});
																	weighingTable
																			.setModel(weighingModel);
																	weighingTable
																			.bindAggregation(
																					"items",
																					{
																						path : "/weighingPathRows",
																						template : WeighingTemplate
																					});
																	
																	
																
														        },error : function(response) 
														        {
																console.log("Request Failed==>",response);
																if (response.responseText.indexOf('<html>') == -1)
																	sap.m.MessageToast.show(JSON.stringify(response.responseText));
																else
																	sap.m.MessageToast.show("Invalid Service Name");
															
												           }
												});
													}
													function onitDataLoad() 
													{
														if (batchNoText.getValue() != undefined) {
															var weighingModel = new sap.ui.model.json.JSONModel();
															var equiLoad = {};
															equiLoad.EntityName = "FinishedWeighing";
															equiLoad.Projection = WEIGHING_PROJECTION;
															equiLoad.Condition = [{
																ColumnName : "BatchNo",
																Value : batchNoText.getValue()
															}];

															$
																	.ajax({
																		type : "POST",
																		url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
																		contentType : "application/json",
																		data : JSON.stringify(equiLoad),
																		dataType : "json",
																		success : function(equip) {
																			
																			weighingModel
																			.setData({
																				weighingPathRows : equip
																			});
																	weighingTable
																			.setModel(weighingModel);
																	weighingTable
																			.bindAggregation(
																					"items",
																					{
																						path : "/weighingPathRows",
																						template : WeighingTemplate
																					});
																	
																	
																			
																			/*weighingModel.setData({
																				rowvalue : equip,
																				weighingCols : weighingCols
																			});
																			weighingTable
																					.setModel(weighingModel);
																			weighingTable
																					.bindAggregation(
																							"columns",
																							"/weighingCols/cols",
																							function(sId,
																									oContext) {
																								var textTV = new sap.ui.commons.TextView();
																								var bindString = oContext
																										.getProperty("BindingAttribute");
																								var bindwidth = oContext
																										.getProperty("width");
																								return new sap.ui.table.Column(
																										sId,
																										{
																											label : "{ColumnName}",
																											template : textTV
																													.bindText(bindString),
																											width : bindwidth,
																											sortProperty : bindString,
																											filterProperty : bindString
																										});
																							});
																			weighingTable
																					.bindRows("/rowvalue");*/

																		}
																	});
														}
													}

																					
													function addweight()
													{
														if (InputField()) 
														{
															var weighingData = {};
															var createJSONData = {};
															weighingData.ContextId = CONTEXT_OBJECT.ContextId;
															weighingData.batchNo = batchNoText.getValue();
															weighingData.bomName = bomNameCombo.getValue();
															weighingData.partName = partNameCombo
																	.getValue();
															weighingData.equipmentName = equipmentNameCombo
																	.getValue();
															weighingData.plannedQty = plannedQtyText
																	.getValue();
															weighingData.weighedQty = weighedQtyText
																	.getValue();
															weighingData.ingredient = ingredientText
																	.getValue();/*
															weighingData.receivingBatchNumber = partBatchCombo
																	.getValue();*/
															weighingData.contentValue = "ADD";
															weighingData.FinishedWeighingId = finishedWeighingId;
															createJSONData.JSONEntityData = weighingData;

															$
																	.ajax({
																		type : "POST",
																		url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedWeighing.xsjs",
																		contentType : "application/json",
																		data : JSON
																				.stringify(createJSONData),
																		dataType : "json",
																		success : function(data) {
																			//weighingTable.clearSelection();
																			sap.m.MessageToast.show(data);
																			onitDataLoad();
																		},
																		error : function(response) {
																			console.log(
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
														} else {
															sap.m.MessageToast.show("Please Enter All the Fields");
														}
													}
													function InputField() {
														if (batchNoText.getValue() == ''
																|| batchNoText.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "Batch Number",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (bomNameCombo.getValue() == ''
																|| bomNameCombo.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "BomName",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (partNameCombo.getValue() == ''
																|| partNameCombo.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "BomItemName",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (equipmentNameCombo.getValue() == ''
																|| equipmentNameCombo.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "EquipmentName",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (operatorNameText.getValue() == ''
																|| operatorNameText.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "OperationName",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (plannedQtyText.getValue() == ''
																|| plannedQtyText.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "Planned Qty",
																	ValidationMessages.ATA_0016_EMPTY
																			+ "OR Zero");
															return false;
														} else if (weighedQtyText.getValue() == ''
																|| weighedQtyText.getValue() == null) {
															sap.m.MessageToast.show("ERROR", "Weighed Qty",
																	ValidationMessages.ATA_0016_EMPTY
																			+ "OR Zero");
															return false;
														} /*else if (batchQtyText.getValue() == ''
																|| batchQtyText.getValue() == null) {
															mbox("ERROR", "Batch Qty",
																	ValidationMessages.ATA_0016_EMPTY
																			+ "OR Zero");
															return false;
														} else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText
																.getValue())) {
															mbox("ERROR", "Weighed Qty",
																	"Should Be Less than or Equal To Batch Qty");
															return false;
														}*/else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText
																.getValue())) {
															sap.m.MessageToast.show("ERROR", "Weighed Qty",
																	"Should Be Equal To Planned Qty");
															return false;
														}
														else if (parseFloat(weighedQtyText.getValue()) <= 0) {
															sap.m.MessageToast.show("ERROR", "Weighed Qty",
																	"Should Be Less than or Equal Zero");
															return false;
														} else if (ingredientText.getValue() == null
																|| ingredientText.getValue() == '') {
															sap.m.MessageToast.show("ERROR", "Ingredient",
																	ValidationMessages.ATA_0016_EMPTY);
															return false;
														} else if (weighedQtyFlag == false) {
															sap.m.MessageToast.show("ERROR", "Weighed Qty",
																	"Should be Integer or Float");
															return false;
														} else
															return true;

													}

													batchNoText
															.attachChange(function() {
																onitDataLoad();
																createweighing.setEnabled(true);
																var weighingLoad = {};
																weighingLoad.EntityName = "FinishedWeighing";
																weighingLoad.Condition = [ {
																	ColumnName : "BatchNo",
																	Value : batchNoText.getValue()
																} ];
																$
																		.ajax({
																			type : "POST",
																			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																			contentType : "application/json",
																			data : JSON
																					.stringify(weighingLoad),
																			dataType : "json",
																			success : function(returnValue) {
																				if (returnValue.length > 0)
																					createweighing
																							.setEnabled(false);
																			}
																		});

																var batchNo = batchNoText.getValue();
																var operationName = CONTEXT_OBJECT.OperationName;
																if (batchNo != null && batchNo != '') {
																	bomNameCombo.removeAllItems();
																	var onChangeLoad = {};
																	onChangeLoad.EntityName = "RuntimeUnitStatus";
																	onChangeLoad.Match = {
																		UnitKey : {
																			UnitNumber : batchNo
																		},
																		Status : "UNIT_FINISHED"
																	};
																	onChangeLoad.Condition = [ {
																		ColumnName : "CurrentOperationName",
																		Value : operationName
																	} ];
																	onChangeLoad.Projection = {
																		QtyCreated : true,
																		UnitKey : {
																			OrderItemObj : {
																				BomKey : {
																					BomName : true,
																					BomRevision : true
																				}
																			}
																		}
																	};
																	$
																			.ajax({
																				type : "POST",
																				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																				contentType : "application/json",
																				data : JSON
																						.stringify(onChangeLoad),
																				dataType : "json",
																				success : function(
																						returnValue) {
																					// console.log("sample",equip);
																					// var bomTemplate = new
																					// sap.ui.core.ListItem({text
																					// :
																					// "{bomFromPath>UnitKey/OrderItemObj/BomKey/BomName}"+"__"+"{bomFromPath>UnitKey/OrderItemObj/BomKey/BomRevision}"});
																					for (var i = 0; i < returnValue.length; i++)
																						bomNameCombo
																								.addItem(new sap.ui.core.ListItem(
																										{
																											text : returnValue[i].UnitKey.OrderItemObj.BomKey.BomName
																													+ "__"
																													+ returnValue[i].UnitKey.OrderItemObj.BomKey.BomRevision
																										}));
																					if (returnValue != null
																							&& returnValue.length > 0) {
																						try {
																							if (bomGlobal != null)
																								bomNameCombo
																										.setValue(bomGlobal);
																							else
																								bomNameCombo
																										.setValue(returnValue[0].UnitKey.OrderItemObj.BomKey.BomName
																												+ "__"
																												+ returnValue[0].UnitKey.OrderItemObj.BomKey.BomRevision);
																							// if(bomNameCombo.getValue()!=null
																							// &&
																							// bomNameCombo.getValue()!='')

																							lotQuantity = returnValue[0].QtyCreated;
																							bomNameCombo
																									.fireChange(bomNameCombo
																											.getValue());
																						} catch (e) {
																							console.log(
																									"from",
																									e);
																						}

																					}

																				}
																			});
																} else {
																	sap.m.MessageToast.show("No BatchNo Found");
																}
															});

													bomNameCombo
															.attachChange(function() {
																console.log("bomNameCombo.getValue()",bomNameCombo.getValue())
																var bomName = bomNameCombo.getValue();
																var splitbom = bomName.split("__");
																var onChangeLoad = {};
																onChangeLoad.EntityName = "BomItem";
																onChangeLoad.Condition = [{
																	ColumnName : "BomKey.BomName",
																	Value : splitbom[0]
																}, {
																	ColumnName : "BomKey.BomRevision",
																	Value : splitbom[1]
																}, ];
																console.log("Console",splitbom);
																// onChangeLoad.Match = {BomKey:{BomName
																// :splitbomName[0]},BomKey:{BomRevision
																// :splitbomName[1]}};
																onChangeLoad.Projection = {
																	PartKey : {
																		PartName : true,
																		PartRevision : true
																	},
																	PlannedQty : true
																};
																$
																		.ajax({
																			type : "POST",
																			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																			contentType : "application/json",
																			data : JSON
																					.stringify(onChangeLoad),
																			dataType : "json",
																			success : function(returnValue) {

																				partNameCombo
																						.removeAllItems();
																				for (var i = 0; i < returnValue.length; i++)
																					partNameCombo
																							.addItem(new sap.ui.core.ListItem(
																									{
																										text : returnValue[i].PartKey.PartName
																												+ "__"
																												+ returnValue[i].PartKey.PartRevision
																									}));

																				if (returnValue != null
																						&& returnValue.length > 0) {
																					try {
																						if (partNumberGlobal != null)
																							partNameCombo
																									.setValue(partNumberGlobal);
																						else
																							partNameCombo
																									.setValue(returnValue[0].PartKey.PartName
																											+ "__"
																											+ returnValue[0].PartKey.PartRevision);
																						partNameCombo
																								.fireChange(partNameCombo
																										.getValue());
																					} catch (e) {
																						console.log("from",
																								e);
																					}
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

																			}
																		});
															});

													/*partBatchCombo
															.attachChange(function() {
																var batchNumberValue = partBatchCombo
																		.getValue();
																for (var index = 0; index < batchQuantity.length; index++) {
																	if (batchQuantity[index].BatchNumber == batchNumberValue) {
																		batchQtyText
																				.setValue(batchQuantity[index].Quantity);
																		break;
																	}
																}
															});*/

													partNameCombo
															.attachChange(function() {
																var partName = partNameCombo.getValue();
																var partSplit = partName.split("__");
																var bomSplit = bomNameCombo.getValue()
																		.split("__");
																var onChangeLoad = {};
																onChangeLoad.EntityName = "BomItem";
																onChangeLoad.Condition = [ {
																	ColumnName : "PartKey.PartName",
																	Value : partSplit[0]
																}, {
																	ColumnName : "PartKey.PartRevision",
																	Value : partSplit[1]
																}, {
																	ColumnName : "BomKey.BomName",
																	Value : bomSplit[0]
																}, {
																	ColumnName : "BomKey.BomRevision",
																	Value : bomSplit[1]
																}, ];
																	onChangeLoad.Projection = {
																	PlannedQty : true,
																	PartKey : {
																		UOM : true
																	}
																};
																$
																		.ajax({
																			type : "POST",
																			url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																			contentType : "application/json",
																			data : JSON
																					.stringify(onChangeLoad),
																			dataType : "json",
																			success : function(returnValue) {
																				// console.log("sample",equip);
																				if (returnValue[0].PartKey.UOM != null
																						&& returnValue[0].PartKey.UOM != '') {
																					plannedQtyText
																							.setValue((returnValue[0].PlannedQty / 100)
																									* lotQuantity);
																					partNameLabel.setText(partNameLabel.getText()+"("+returnValue[0].PartKey.UOM+")");
																				} else {
																					plannedQtyText
																							.setValue((returnValue[0].PlannedQty / 100)
																									* lotQuantity);
																					plannedQtyText.setText("PartName");
																				}
														     					/*var onChangePartLoad = {};
																				onChangePartLoad.EntityName = "FinishedGoodStore";
																				onChangePartLoad.Condition = [
																						{
																							ColumnName : "ProductName",
																							Value : partName
																						},,
																						{
																							ColumnName : "PartRevision",
																							Value : partSplit[1]
																						},
																						{
																							ColumnName : "ProductStatus",
																							Value : "AUTHORIZED"
																						} ];
																				onChangePartLoad.Projection = {
																					BatchNumber : true,
																					Quantity : true
																				};
																				$
																						.ajax({
																							type : "POST",
																							url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																							contentType : "application/json",
																							data : JSON
																									.stringify(onChangePartLoad),
																							dataType : "json",
																							success : function(
																									returnAdd) {
																								batchQuantity = returnAdd;
																								var receivingbatchTemplate = new sap.ui.core.ListItem(
																										{
																											text : "{receivingbatchFromPath>BatchNumber}"
																										});
																								var batchItemModel = new sap.ui.model.json.JSONModel();
																								batchItemModel
																										.setData({
																											batchItemPathRows : returnAdd
																										});
																								sap.ui
																										.getCore()
																										.setModel(
																												batchItemModel,
																												"receivingbatchFromPath");
																								partBatchCombo
																										.bindItems(
																												"receivingbatchFromPath>/batchItemPathRows",
																												receivingbatchTemplate);
																								if (returnAdd.length > 0) {
																									partBatchCombo
																											.setValue(returnAdd[0].BatchNumber);
																									batchQtyText
																											.setValue(returnAdd[0].Quantity);
																								}
																							},
																							error : function(
																									response) {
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
																							}
																						});*/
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

																			}
																		});
															});
													
													 weighBox = new sap.m.VBox({
															items : [ eSignUserText = new sap.m.Text({
																text : "User Name"
															}), eSignUserInput = new sap.m.Input( {
																placeholder : "Enter User Name...",
																width : "250px"
															}), eSignUserPasswordText = new sap.m.Text({
																text : "Password"
															}), eSignUserPasswordInput = new sap.m.Input({
																placeholder : "Enter Password...",
																type : "Password",
																width : "250px"
															}),weighingSignButton = new sap.ui.commons.Button({
																style : sap.ui.commons.ButtonStyle.Accept,
																text : "Sign In"
															})],
															justifyContent : sap.m.FlexJustifyContent.Start,
															alignItems : sap.m.FlexAlignItems.Center
														});

													 /*,weighingSignButton = new sap.ui.commons.Button({
														style : sap.ui.commons.ButtonStyle.Accept,
														text : "Sign In"
													})*/
													 
													 weighingDialog = new sap.m.Dialog({
															beginButton : new sap.m.Button({
																text : "Close",
																press : function() {
																	weighBox.removeItem(weighingSignButton);
																	weighingDialog.close();
																}
															})
														});
													 function addApproval()
														{
														       
															addESignatureContents();
														
														}
														function addESignatureContents(){
															weighingDialog.setTitle("Electronic Signature Required");
															weighingDialog.removeAllContent();
															weighingDialog.addContent(weighBox);
															weighingDialog.open();
														}
														weighingSignButton.attachPress(function() {
															var eSignData = {};
															var userid = eSignUserInput
															.getValue();
															var password = eSignUserPasswordInput
															.getValue();

															if (userid == '') {
																alert('Invalid User.');

															} else {
																if (password == '') {
																	alert('Invalid Password.');
																} else {
																	eSignData.UserId = userid;
																	eSignData.Password = password;
																	eSignData.ESign = true;
																	$
																	.ajax({
																		type : "POST",
																		url : "/AtachiNGIMES/xsds/login/loginService.xsjs",

																		contentType : "application/json",
																		data : JSON
																		.stringify(eSignData),
																		dataType : "json",

																		success : function(
																				response) {
																			console
																			.log(
																					"Result==>",
																					response);
																			console
																			.log(
																					"Esign Response: ",
																					response);
																			console
																			.log("Esign Response: "
																					+ response);
																			if (typeof response === "undefined") {

																				console
																				.log("Soming went wrong...Check with Administrator");
																				console
																				.log("Soming went wrong...Check with Administrator");
																			} else {

																				if (response === "loginSuccess") {
																					eSignResponseTV
																					.setText("Esign Respose1: "
																							+ response);
																			// oController.startUnit();
																			var createJSONData = {};
																			var data = {};
																			data.FinishedWeighingId = finishedWeighingId;
																			data.Status = "APPROVED";
																			data.contentValue = "UPDATE";
																			createJSONData.JSONEntityData = data;
																			$
																					.ajax({
																						type : "POST",
																						url : "/AtachiNGIMES/xsds/shopfloor/CreateFinishedWeighing.xsjs",

																						contentType : "application/json",
																						data : JSON
																								.stringify(createJSONData),
																						dataType : "json",

																						success : function(
																								response) {
																							console
																									.log(
																											"Result==>",
																											response);
																							ServerResponse
																									.setText(response);
																							onitDataLoad();
																							approve
																									.setEnabled(false);
																						}

																					});

																			weighingDialog
																					.close();
																		} else {
																					sap.m.MessageToast.show("Esign Response: "
																							+ response);
																				}
																			}
																		},
																		error : function(
																				response) {
																			console.log(
																					"Request Failed==>",
																					response);
																			console.log("Esign Response: "
																					+ response);
																		},

																	});
																}

															}
														});
														
														/*var batchPrintTV = new sap.m.TextArea();
														batchDialog = new sap.m.Dialog({
																beginButton : new sap.m.Button({
																	text : "Close",
																	press : function() 
																	{
																		weighBox.removeItem(batchPrintTV);
																		printDialog.close();
																	}
																})
															});
														
															function addPrintContents(){
																batchDialog.setTitle("Print Label");
																batchDialog.removeAllContent();
																batchDialog.addContent(batchPrintTV);
																batchDialog.open();
															}
														
														
														
														
														function batchPrint() {
															console.log("Hi", arraybatch);
															batchPrintTV.setText("WeighingId:    "
																	+ arraybatch[0] + "\n" + "BatchNo:       "
																	+ arraybatch[1] + "\n" + "BomName:       "
																	+ arraybatch[2] + "\n" + "BomItemName:   "
																	+ arraybatch[3] + "\n" + "IngredientName:"
																	+ arraybatch[4] + "\n"
																	+ "RecommendedWeight:" + arraybatch[5]
																	+ "\n" + "EquipmentName: " + arraybatch[6]
																	+ "\n" + "OperatorName:  " + arraybatch[7]
																	+ "\n");
															var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell()
																	.setColSpan(3);
															batchDialogLayout.createRow(eSignResponseCell.addContent(batchPrintTV));
															batchDialog.addContent(batchDialogLayout);
															batchDialog.open();
														}*/
														
													weighingTable.attachSelectionChange(function(oEvent) 
															{
																var selectedRowIndex = oEvent.getParameter("listItem");
																var status 			 = selectedRowIndex.getBindingContext().getProperty("ProductStatus");
																if (status == "OPEN") 
																{
																	addWeighing.setEnabled(true);
																	bomNameCombo.removeAllItems();
																	partNameCombo.removeAllItems();
																	approve.setEnabled(true);
																	arraybatch = [];
																	
																	finishedWeighingId= selectedRowIndex.getBindingContext().getProperty("FinishedWeighingId");
																	arraybatch[arraybatch.length] = finishedWeighingId;
																	var batchNo= selectedRowIndex.getBindingContext().getProperty("BatchNo");
																	
																	arraybatch[arraybatch.length] = batchNo;
																	batchNoText.setValue(batchNo);
																	batchNoText.fireChange(batchNoText.getValue());

																	var bomName= selectedRowIndex.getBindingContext().getProperty("BomKey/BomName");
																	var bomRevision= selectedRowIndex.getBindingContext().getProperty("BomKey/BomRevision");
																	arraybatch[arraybatch.length] = bomName;
																	bomGlobal = bomName + "__"+ bomRevision;
																	var partNumber= selectedRowIndex.getBindingContext().getProperty("PartKey/PartName");
																	var partRevision= selectedRowIndex.getBindingContext().getProperty("PartKey/PartRevision");
																	
																	partNumberGlobal = partNumber + "__"+ partRevision;
																	arraybatch[arraybatch.length] = partNumber;
																	arraybatch[arraybatch.length] =  selectedRowIndex.getBindingContext().getProperty("IngredientName");
																	arraybatch[arraybatch.length] = selectedRowIndex.getBindingContext().getProperty("RecommendedWeight");
																	arraybatch[arraybatch.length] =  selectedRowIndex.getBindingContext().getProperty("EquipmentName");
																	arraybatch[arraybatch.length] = selectedRowIndex.getBindingContext().getProperty("ContextId/EmployeeName");
																			
																} else {
																	addWeighing.setEnabled(false);
																	approve.setEnabled(false);
																	finishedWeighingId = null;
																	partNumberGlobal = null;
																	bomGlobal = null;
																}

															});

														 	    
													     
													return vbox;

												}
											  
										}
										

									});
