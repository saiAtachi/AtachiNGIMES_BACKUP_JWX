sap.ui
		.jsview(
				"app.view.WorkOrder_History",
				{

					getControllerName : function() {
						return "app.view.WorkOrder_History";
					},
					createContent : function(oController) {
						/* Initialising local variables */

						
						var workOrderApprovalTable = null;
						
						var lotTemplate = null;

						var MONTHS_CONSTANT = [ "Jan", "Feb", "Mar", "Apr",
								"May", "Jun", "Jul", "Aug", "Sep", "Oct",
								"Nov", "Dec" ];

						/* Creating Create MTS Unit Page */
						var rPage = new sap.m.Page({
							
							 title:"Create WorkOrder Lot ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
							showNavButton : true,
							navButtonTap : function() {
								 if(saveLaunchPad!="" ){
										app.to("launchPad");
									}
									else{
									app.to("screenSelection");
									}
							},
							content : getControls()
						}).addStyleClass("BackgroundStyle");

						return rPage;

						/* Initialising Page Controls */
						function getControls() {
							var vbox = new sap.m.VBox(
									{
										items : [

												partnumberLabel = new sap.m.Text(
														{
															text : "Select Part Number"
														})
														.addStyleClass("label1"),

												selectPartCombo = new sap.m.Select(
														{
															placeholder : "Select Part Number",
															width : "250px",
														}),
												loadParts(),

												orderNumberLabel = new sap.m.Text(
														{
															text : "Order Number "
														})
														.addStyleClass("label1"),
												orderNumberTF = new sap.m.Input(
														{
															width : '250px',
															enabled : false,
															value : "WO-XXXXXXXX"
														}),
												bomLabel = new sap.m.Text({
													text : "Bom Name "
												}).addStyleClass("label1"),
												bomTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),

												specificationLabel = new sap.m.Text(
														{
															text : "Specification Name "
														})
														.addStyleClass("label1"),
												specificationTF = new sap.m.Input(
														{
															width : '250px',
															enabled : false
														}),
												prodLineLabel = new sap.m.Text(
														{
															text : "Production Line Name "
														})
														.addStyleClass("label1"),
												prodLineTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),

												workflowLabel = new sap.m.Text(
														{
															text : "Workflow Name "
														})
														.addStyleClass("label1"),
												workflowTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),
												lotQuantityLabel = new sap.m.Text(
														{
															text : "Enter Lot Quantity "
														})
														.addStyleClass("label1"),
												lotQuantityTF = new sap.m.Input(
														{
															width : '250px'
														}),
												actionLabel = new sap.m.Text({
													text : "Select Action"
												}).addStyleClass("label1"),

												selectActionCombo = new sap.m.Select(
														{
															placeholder : "Select Action",
															width : "250px",
														}),
												loadActionItems(),
												goButton = new sap.m.Button(
														{
															text : 'GO',
															type : sap.m.ButtonType.Accept,
															press : performAction
														})
														.addStyleClass("buttonStyle"),

												workOrderApprovalTable = new sap.m.Table(
														{
															growing : true,
															growingThreshold : 3,
															inset : false,
															mode : "SingleSelectLeft",
															showUnread : true,
															growingScrollToLoad : false,
															selectionChange : function(
																	oEvent) {
																var oSelectedItem = oEvent
																		.getParameter("listItem");
																var orderNumber = oSelectedItem
																		.getBindingContext()
																		.getProperty(
																				"OrderNumber");
																sequenceId = oSelectedItem
																		.getBindingContext()
																		.getProperty(
																				"SequenceId");

																if (orderNumber != null) {

																	orderNumberTF
																			.setValue(orderNumber);
																	gobalOrderNumber = orderNumber;
																	console
																			.log("Current Order Number and its SequenceId= "
																					+ orderNumber
																					+ ","
																					+ sequenceId);
																	var partValue = oSelectedItem
																			.getBindingContext()
																			.getProperty(
																					"PartName")
																			+ "__"
																			+ oSelectedItem
																					.getBindingContext()
																					.getProperty(
																							"PartRevision");

																	try {
																		selectPartCombo
																				.setSelectedItem(new sap.ui.core.ListItem(
																						{
																							text : partValue
																						}));
																		selectPartCombo
																				.fireChange();
																	} catch (e) {
																	}
																	lotQuantityTF
																			.setValue(oSelectedItem
																					.getBindingContext()
																					.getProperty(
																							"LotQuantity"))
																	
																}

															}
														}), initialiseTable(),
												loadTable()

										],
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});

							function loadTable() {

								workOrderApprovalTable.unbindAggregation();
								var viewData = null;
								gobalOrderNumber = null;

								if (IS_WOAPPROVER && IS_WOCREATOR) {
									viewData = {};
									viewData.Condition = [ {
										ColumnName : "Status",
										Value : [ "REQUESTED_FOR_CHANGES",
												"CREATED",
												"WAITING_FOR_APPROVAL" ]
									} ];
									viewData.EntityName = "WorkOrderApprovalStatus";

								} else if (IS_WOAPPROVER) {
									viewData = {};
									viewData.Condition = [ {
										ColumnName : "Status",
										Value : [ "WAITING_FOR_APPROVAL" ]
									} ];
									viewData.EntityName = "WorkOrderApprovalStatus";

								} else if (IS_WOCREATOR) {
									viewData = {};
									viewData.Condition = [ {
										ColumnName : "Status",
										Value : [ "REQUESTED_FOR_CHANGES",
												"CREATED", ]
									} ];
									viewData.EntityName = "WorkOrderApprovalStatus";

								}

								if (viewData != null) {

									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",
												success : function(data) {
													if (data != null
															&& data != "") {
														var lotModel = new sap.ui.model.json.JSONModel();
														lotModel
																.setData({
																	WOApprovalRows : data
																});
														workOrderApprovalTable
																.setModel(lotModel);
														workOrderApprovalTable
																.bindAggregation(
																		"items",
																		{
																			path : "/WOApprovalRows",
																			template : lotTemplate
																		});

													}

												}
											});
								}

							}
							function initialiseTable() {
								workOrderApprovalTable
										.addColumn(new sap.m.Column(
												{
													header : new sap.m.Label({
														text : "OrderNumber"
													})
															.addStyleClass("sapMListTbl sapMLabel"),
													hAlign : "Left",
													popinDisplay : "Inline",
													minScreenWidth : "XXSmall",
													width : "40%",

												}));

								workOrderApprovalTable
										.addColumn(new sap.m.Column(
												{
													header : new sap.m.Label({
														text : "Originator"
													})
															.addStyleClass("sapMListTbl sapMLabel"),
													hAlign : "Left",
													popinDisplay : "Inline",
													minScreenWidth : "XXSmall",
													width : "40%",

												}));
								workOrderApprovalTable
										.addColumn(new sap.m.Column(
												{
													header : new sap.m.Label({
														text : "Approver"
													})
															.addStyleClass("sapMListTbl sapMLabel"),
													hAlign : "Left",
													popinDisplay : "Inline",
													minScreenWidth : "XXSmall",
													width : "40%",

												}));

								workOrderApprovalTable
										.addColumn(new sap.m.Column(
												{
													header : new sap.m.Label({
														text : "Status"
													})
															.addStyleClass("sapMListTbl sapMLabel"),
													hAlign : "Left",
													popinDisplay : "Inline",
													minScreenWidth : "XXSmall",
													width : "40%",

												}));

								workOrderApprovalTable
										.addColumn(new sap.m.Column(
												{
													header : new sap.m.Label({
														text : "ModifiedTime"
													})
															.addStyleClass("sapMListTbl sapMLabel"),
													hAlign : "Left",
													popinDisplay : "Inline",
													minScreenWidth : "XXSmall",
													width : "40%",

												}));

								lotTemplate = new sap.m.ColumnListItem({
									type : "Navigation",
									unread : false,
									vAlign : "Middle",
									cells : [ new sap.m.Text({
										text : "{OrderNumber}",
										wrapping : false
									}), new sap.m.Text({
										text : "{Originator}",
										wrapping : false
									}), new sap.m.Text({
										text : "{Approver}",
										wrapping : false
									}), new sap.m.Text({
										text : "{Status}",
										wrapping : false
									}), new sap.m.Text({
										text : "{ModifiedTime}",
										wrapping : false
									}) ]
								});

							}

							function approverWOAH() {

								if (gobalOrderNumber != null) {
									goButton.setEnabled(false);

									var createJSONData = {};
									createJSONData.cmd = "ApproveWOAH";
									createJSONData.OrderNumber = orderNumberTF
											.getValue();
									createJSONData.Status = "APPROVED";
									createJSONData.Approver = sessionUserId;
									createJSONData.ContextId = CONTEXT_OBJECT.ContextId;
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateWorkOrderService.xsjs",

												contentType : "application/json",
												data : JSON
														.stringify(createJSONData),
												dataType : "json",

												success : function(orderNumber) {
													goButton.setEnabled(true);

													sap.m.MessageToast
															.show("Work Order Approved : "
																	+ orderNumber);
													loadTable();

												}

											});

								} else {
									sap.m.MessageToast
											.show("Please Select Work Order and Continue.");
								}

							}

							function requestChangesWOAH() {

								if (gobalOrderNumber != null) {
									goButton.setEnabled(false);

									var createJSONData = {};
									createJSONData.cmd = "SubmitWOAH";
									createJSONData.OrderNumber = orderNumberTF
											.getValue();
									createJSONData.Status = "REQUESTED_FOR_CHANGES";
									createJSONData.Approver = sessionUserId;
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateWorkOrderService.xsjs",

												contentType : "application/json",
												data : JSON
														.stringify(createJSONData),
												dataType : "json",

												success : function(orderNumber) {
													goButton.setEnabled(true);

													sap.m.MessageToast
															.show("Work Order Sent for Changes : "
																	+ orderNumber);
													loadTable();

												}

											});

								} else {
									sap.m.MessageToast
											.show("Please Select Work Order and Continue.");
								}

							}

							/*
							 * This function will load actions based
							 * WOCREATER,WOAPPROVER Privillages.
							 */
							function loadActionItems() {

								if (IS_WOAPPROVER && IS_WOCREATOR) {
									actionItems = [ "Create New WorkOrder",
											"Submit WorkOrder",
											"Approve WorkOrder",
											"Request For Changes",
											"ADD Comments", "Show History" ];

								} else if (IS_WOAPPROVER) {
									actionItems = [ "Approve WorkOrder",
											"Request For Changes",
											"ADD Comments", "Show History" ];

								} else if (IS_WOCREATOR) {
									actionItems = [ "Create New WorkOrder",
											"Submit WorkOrder", "ADD Comments",
											"Show History" ];
								}
								for (var i = 0; i < actionItems.length; i++) {
									selectActionCombo
											.addItem(new sap.ui.core.ListItem({
												text : actionItems[i]
											}));
								}

							}
							function performAction() {
								var action = selectActionCombo
										.getSelectedItem().getText();
								switch (action) {
								case "Create New WorkOrder":
									createNewWorkOrders();
									break;
								case "Submit WorkOrder":
									submitWorkOrder();
									break;

								case "Approve WorkOrder":
									approverWOAH()
									break;
								case "Request For Changes":
									requestChangesWOAH();
									break;
								case "ADD Comments":

									break;
								case "Show History":

									break;

								}
							}

							function submitWorkOrder() {

								if (gobalOrderNumber != null) {
									goButton.setEnabled(false);

									var createJSONData = {};
									createJSONData.cmd = "SubmitWOAH";
									createJSONData.OrderNumber = orderNumberTF
											.getValue();
									createJSONData.Status = "WAITING_FOR_APPROVAL";
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateWorkOrderService.xsjs",

												contentType : "application/json",
												data : JSON
														.stringify(createJSONData),
												dataType : "json",

												success : function(orderNumber) {
													goButton.setEnabled(true);

													loadTable();
													sap.m.MessageToast
															.show("Work Order Submitted for Approval.");

												}

											});

								} else {
									sap.m.MessageToast
											.show("Please Select Work Order and Continue.");
								}

							}

							function createNewWorkOrders() {

								if (spObject != null && bomflag && spflag
										&& workflowflag && plflag
										&& lotQuantityTF.getValue() != null
										&& lotQuantityTF.getValue() != "") {
									goButton.setEnabled(false);
									var partValue = selectPartCombo
											.getSelectedItem().getText();
									var partArray = partValue.split("__");

									var bomValue = bomTF.getValue();
									var bomArray = bomValue.split("__");
									var workflowValue = workflowTF.getValue();

									var data = {};
									var createJSONData = {};
									data.PartName = partArray[0];
									data.PartRevision = partArray[1];
									data.BomName = bomArray[0];
									data.BomRevision = bomArray[1];
									data.WorkflowName = workflowValue;
									data.LotQuantity = parseInt(lotQuantityTF
											.getValue());
									data.Originator = sessionUserId;
									data.SpecificationName = spObject.SpecificationName;
									data.ProductionLineName = spObject.ProductionLineObject.ProductionLineName;
									data.Status = "CREATED";
									createJSONData.cmd = "CreateWOAH";
									createJSONData.EntityName = "WorkOrderApprovalHistory";

									createJSONData.JSONEntityData = data;

									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateWorkOrderService.xsjs",

												contentType : "application/json",
												data : JSON
														.stringify(createJSONData),
												dataType : "json",

												success : function(orderNumber) {
													console.log("Result==>",
															orderNumber);

													orderNumberTF
															.setValue(orderNumber);
													goButton.setEnabled(true);
													sap.m.MessageToast
															.show("Work Order Object Created.");
													loadTable();
												}

											});

								} else {
									sap.m.MessageToast
											.show("Seleted Part or Linked Bom not valid/Lot Quantity is null");
								}

							}

							var partData = null;

							selectPartCombo
									.attachChange(function() {
										bomflag = false;
										spflag = false;
										workflowflag = false;
										plflag = false;
										goButton.setEnabled(false);
										var bomData = {};
										bomData.EntityName = "ConfigurationValues";
										bomData.Condition = [
												{
													ColumnName : "EntityName",
													Value : selectPartCombo
															.getSelectedItem()
															.getText(),

												},
												{
													ColumnName : "ConfigurationName",
													Value : CONFIGURATION_NAME,

												} ];
										bomData.Projection = {
											AttributeValues : true,

										};
										$
												.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

													contentType : "application/json",
													data : JSON
															.stringify(bomData),
													dataType : "json",

													success : function(data) {

														if (data.length > 0) {
															var tempValue = data[0].AttributeValues;
															console
																	.log("tempValue"
																			+ tempValue);
															var tempArray = tempValue
																	.split(";");
															if (tempArray[0] != null
																	&& tempArray[0] != "") {

																bomValue = tempArray[0];
																bomTF
																		.setValue(bomValue);
																bomflag = true;
																// refreshBomItems();
															} else {
																sap.m.MessageToast
																		.show('Bom was not available for the selected Part and Please configure it in Configuration Tab(PartNode).');

															}
														} else {
															sap.m.MessageToast
																	.show("Part was not configured in Configuration Tab(Part).");
														}

													}

												});

										for (var i = 0; i < partData.length; i++) {
											if (selectPartCombo
													.getSelectedItem()
													.getText() == (partData[i].PartName
													+ "__" + partData[i].PartRevision)) {
												spObject = partData[i].SpecificationName;
												if (spObject != undefined
														&& spObject != null) {
													if (spObject.SpecificationName != undefined
															&& spObject.SpecificationName != null) {
														spflag = true;
														specificationTF
																.setValue(spObject.SpecificationName);
													} else {
														sap.m.MessageToast
																.show("SpecificationName was not available for the Specification and Please create it in Designer Tab(Specification).");
													}
													if (spObject.WorkFlowName != undefined
															&& spObject.WorkFlowName.WorkflowName != undefined) {
														workflowflag = true;
														workflowTF
																.setValue(spObject.WorkFlowName.WorkflowName);
													} else {
														sap.m.MessageToast
																.show("WorkflowName was not available for the avaliable Specification in the Part and Please configure it in Designer Tab(Specification).");
													}
													if (spObject.ProductionLineObject != undefined
															&& spObject.ProductionLineObject.ProductionLineName != undefined) {
														plflag = true;
														prodLineTF
																.setValue(spObject.ProductionLineObject.ProductionLineName);
														goButton
																.setEnabled(true);
														// refreshWCandEquipment();
													} else {
														sap.m.MessageToast
																.show("ProductionLine was not available for the Specification and Please create it in Designer Tab(Specification).");
													}

												} else {
													sap.m.MessageToast
															.show("Specification Object was not available for the selected Part and Please configure it in Designer Tab(Part).");
												}

											}
										}

									});

							/*
							 * This function will create new OrderNumber based
							 * on ManufacturedToStockOrder Flag either
							 * Hourly/Daily
							 */
							function setOrderNumber() {
								lotQuantityTF.setEnabled(false);
								var date = new Date();
								var day = date.getDate();
								var monthIndex = date.getMonth();
								var year = date.getFullYear();

								if (ACTIVE_CONFIGURATION_OBJ.ManufacturedToStockOrder == "Hourly") {
									lotQuantityTF.setValue(day
											+ MONTHS_CONSTANT[monthIndex]
											+ year + date.getHours());
								} else {
									lotQuantityTF.setValue(day
											+ MONTHS_CONSTANT[monthIndex]
											+ year);
								}
							}

							/*
							 * This function will load Parts with PartType
							 * Semi-finished/Product
							 */
							function loadParts() {
								// Loading Parts
								var oAttributeMapData_part = {};
								oAttributeMapData_part.EntityName = "Part";
								oAttributeMapData_part.Condition = [ {
									ColumnName : "PartType",
									Value : "PRODUCT",
									ConType : "or"
								}, {
									ColumnName : "PartType",
									Value : "SEMI-FINISHED",
									ConType : "or"
								} ];
								oAttributeMapData_part.Projection = {
									PartName : true,
									PartRevision : true,
									UOM : true,
									SpecificationName : {
										SpecificationName : true,
										WorkFlowName : {
											WorkflowName : true
										},
										ProductionLineObject : {
											ProductionLineName : true
										},
										BomName : {
											BomName : true,
											BomRevision : true
										}
									}
								};
								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(oAttributeMapData_part),
											dataType : "json",
											success : function(data) {
												if (data != "") {
													partData = data;
													for (var i = 0; i < data.length; i++) {
														if (data[i].UOM != "EACH") {
															selectPartCombo
																	.addItem(new sap.ui.core.ListItem(
																			{
																				text : data[i].PartName
																						+ "__"
																						+ data[i].PartRevision
																			}));
														}

													}
													try {
														selectPartCombo
																.setSelectedItem(selectPartCombo
																		.getFirstItem());
														selectPartCombo
																.fireChange();
													} catch (e) {
													}
												} else {

												}
											}

										});
							}

							/*
							 * This function will set the sample UnitNumber
							 * based on Configured Prepix
							 */
							function setUnitNumber() {
								orderNumberTF.setEnabled(false);

								var prefixValue = ACTIVE_CONFIGURATION_OBJ.PrefixObject.PrefixName;
								if (prefixValue != null && prefixValue != "") {
									var prefixData = {};
									prefixData.EntityName = "Prefix";
									prefixData.Condition = [ {
										ColumnName : "PrefixName",
										Value : prefixValue,

									} ];
									prefixData.Projection = {
										PrefixTag : true,

									};

									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

												contentType : "application/json",
												data : JSON
														.stringify(prefixData),
												dataType : "json",

												success : function(data) {

													if (data != null
															&& data.length == 1
															&& data[0].PrefixTag != null
															&& data[0].PrefixTag != "") {
														prefix = data[0].PrefixTag;

														orderNumberTF
																.setValue(prefix
																		+ "-XXXXXXXX");

													}

												}
											});
								} else {
									sap.m.MessageToast
											.show("Prefix was not configured in Active Configuration Object(Designer Tab).");
								}
							}

							return vbox;

						}

					}

				});
