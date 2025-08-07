sap.ui
		.jsview(
				"app.view.Create_WorkOrder_Lot",
				{

					getControllerName : function() {
						return "app.view.Create_WorkOrder_Lot";
					},
					createContent : function(oController) {
						
						/* Initialising local variables */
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
							content : [new sap.m.PullToRefresh({
								 refresh: function(){
									// pullToRefresh.setDescription("Loaded");
									 refreshControl();
										//   pullToRefresh.hide();
								
								
									  }
								    }),getControls()]
						}).addStyleClass("BackgroundStyle");

						return rPage;

					
						/* Initialising Page Controls */
						function getControls() {

							var selectPartCombo = null;

							var lotQuantityTF = null;
							var orderNumberTF = null;
							var bomTF = null;
							var specificationTF = null;
							var prodLineTF = null;
							var workflowTF = null;
							var prefix = "";
							var bomflag = false;
							var spflag = false;
							var workflowflag = false;

							var plflag = false;
							var partData = null;
							var gobalOrderNumber = null;

							var workflowNameValue = null;
							var bomValue = null;
							var lotQuantityLabel = null;
							var goButton = null;
							var partnumberLabel = null;
							var orderNumberLabel = null;

							var bomLabel = null;
							var prodLineLabel = null;
							var workflowLabel = null;
							var specificationLabel = null;
							var actionItems = [];
							var actionLabel = null;
							var selectActionCombo = null;
							var serAllowedLable = null;
							var serAllowedCB = null;
							var serializedAllowed =null;
					
							var sequenceId = null;
							var workOrderTemplate = null;
							var woHistoryTemplate = null;
							var spObject = null;

							var MONTHS_CONSTANT = [ "Jan", "Feb", "Mar", "Apr",
									"May", "Jun", "Jul", "Aug", "Sep", "Oct",
									"Nov", "Dec" ];

							var vbox = new sap.m.VBox(
									{
										items : [
											
										     	partnumberLabel = new sap.m.Text({
													text : "Select Part Number"
												}).addStyleClass("label1"),

												selectPartCombo = new sap.m.Select({
													placeholder : "Select Part Number",
													width : "250px",
												}),
												
												orderNumberLabel = new sap.m.Text({
													text : "Order Number "
												}).addStyleClass("label1"),
												orderNumberTF = new sap.m.Input({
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

												specificationLabel = new sap.m.Text({
													text : "Specification Name "
												}).addStyleClass("label1"),
												specificationTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),
												prodLineLabel = new sap.m.Text({
													text : "Production Line Name "
												}).addStyleClass("label1"),
												prodLineTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),

												workflowLabel = new sap.m.Text({
													text : "Workflow Name "
												}).addStyleClass("label1"),
												workflowTF = new sap.m.Input({
													width : '250px',
													enabled : false
												}),
												
							        		     serAllowedLable =  new sap.m.Text({
														text : "Serialize Lot "
													}).addStyleClass("label1"),
							        		    
												 serAllowedCB = new sap.m.CheckBox({

														change : function() {

															if (serAllowedCB.getSelected()) {
																serializedAllowed =true;
																serAllowedCB.setText("True");

															} else {
																console.log("NOk");
																serializedAllowed =false;
																serAllowedCB.setText("False");
															}

														}

													}),
												lotQuantityLabel = new sap.m.Text({
													text : "Enter Lot Quantity "
												}).addStyleClass("label1"),
												lotQuantityTF = new sap.m.Input({
													width : '250px'
												}),
												actionLabel = new sap.m.Text({
													text : "Select Action"
												}).addStyleClass("label1"),

												selectActionCombo = new sap.m.Select({
													placeholder : "Select Action",
													width : "250px",
												}),
												
												goButton = new sap.m.Button({
													text : 'GO',
													type : sap.m.ButtonType.Accept,
													press : performAction
												}).addStyleClass("buttonStyle"),
												historyOrderNumberLabel = new sap.m.Text({
													text : "Search Order Number "
												}).addStyleClass("label1"),
												historyOrderNumberLabel.setVisible(false),
												 historyOrderNumberTF = new sap.m.SearchField({
													placeholder : "Enter Unit Number",
													search : searchWorkOrder,
													//liveChange : searchWorkOrder,
													width : '250px'
												}),
												historyOrderNumberTF.setVisible(false),
												  panel =   new sap.m.Panel({
							                             //headerText: "Standard Transactions",
							                             content: [
						                                      
							      				        			 
							      				        			  workOrderTable = new sap.m.Table("workOrderTable", {
							      				        				growing : true,
							      				        				width : "800px",
							      										growingThreshold : 3,
							      										inset : false,
							      										mode : "SingleSelectLeft",
							      										showUnread : true,
							      										growingScrollToLoad : false,
							      										selectionChange : function(oEvent) {
							    											var oSelectedItem = oEvent
							    													.getParameter("listItem");
							    											var orderNumber = oSelectedItem
							    													.getBindingContext()
							    													.getProperty("OrderNumber");
							    											sequenceId = oSelectedItem
							    													.getBindingContext()
							    													.getProperty("SequenceId");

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
							    														.getProperty("PartName")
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
							      									
							      	    				        		 })			        		


							      				     
						                             ],
						                             width: screen.width+"px",
						                            
						                             }),
						                             scroll = new sap.m.ScrollContainer({
					      				 				  
						                            	 width : screen.width+"px",
						                                 horizontal : true,
						                                 vertical : true,
						                                 		                            	 
					      				 					  
					      				 					}),
					      				 					//scroll.addContent(woApprovalHistoryTable),
					      				 					scroll.addContent(workOrderTable),  
					      				 						      					      	
					      				 			
					      				 					 
										         ],
									
									
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});

							workOrderTable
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

					workOrderTable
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
					workOrderTable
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

					workOrderTable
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

					workOrderTable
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
					
					workOrderTable
					.addColumn(new sap.m.Column(
							{
								header : new sap.m.Label({
									text : "CurrentOperationName"
								})
										.addStyleClass("sapMListTbl sapMLabel"),
								hAlign : "Left",
								popinDisplay : "Inline",
								minScreenWidth : "XXSmall",
								width : "40%",

							}));
				
					workOrderTemplate = new sap.m.ColumnListItem({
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
						}), new sap.m.Text({
							text : "{CurrentOperationName}",
							wrapping : false
						})]
					});
						
					
						

					woHistoryTemplate = new sap.m.ColumnListItem({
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
						}), new sap.m.Text({
							text : "{CurrentOperationName}",
							wrapping : false
						}) ]
					});
				
					
				
						
							loadParts();
							loadActionItems();
							
							var cancelScreen = new sap.m.Button({
								text : "Back",
								//press : addMainComponents,
								press : addComponents,
								type : sap.m.ButtonType.Accept
							}).addStyleClass("buttonStyle");
							var headTitle = new sap.m.Text()
									.addStyleClass("label1");
						
							serAllowedCB.setSelected(true);
						/*	var historyOrderNumberLabel = new sap.m.Text({
								text : "Search Order Number "
							}).addStyleClass("label1");
							var historyOrderNumberTF = new sap.m.SearchField({
								placeholder : "Enter Unit Number",
								search : searchWorkOrder,
								//liveChange : searchWorkOrder,
								width : '250px'
							})*/
							
							initialiseTable();
							loadTable();
						//	addMainComponents();
						//	initialiseHistoryTable();
							function historyLoad() {
								loadHistoryTable();
								/*headTitle.setText('Work Order History');
								vbox.addItem(headTitle);
								vbox.addItem(historyOrderNumberLabel);
								vbox.addItem(historyOrderNumberTF);
								vbox.addItem(woApprovalHistoryTable);*/
								
								vbox.addItem(cancelScreen);
								
							}

							function addMainComponents() {
								vbox.removeAllItems();
								vbox.addItem(partnumberLabel);
								vbox.addItem(selectPartCombo);
								vbox.addItem(orderNumberLabel);
								vbox.addItem(orderNumberTF);
								vbox.addItem(bomLabel);
								vbox.addItem(bomTF);
								vbox.addItem(specificationLabel);
								vbox.addItem(specificationTF);
								vbox.addItem(prodLineLabel);
								vbox.addItem(prodLineTF);
								vbox.addItem(workflowLabel);
								vbox.addItem(workflowTF);
								vbox.addItem(serAllowedLable);
								vbox.addItem(serAllowedCB);
								vbox.addItem(lotQuantityLabel);
								vbox.addItem(lotQuantityTF);
								vbox.addItem(actionLabel);
								vbox.addItem(selectActionCombo);
								vbox.addItem(goButton);
								vbox.addItem(workOrderTable);
								
							}
							
							
							function addComponents() {
								cancelScreen.setVisible(false);
								historyOrderNumberLabel.setVisible(false);
								historyOrderNumberTF.setVisible(false);
								loadTable();
								
							}

							function searchWorkOrder() {
								var enteredWONumber = historyOrderNumberTF
										.getValue();
								if (enteredWONumber != "") {

									loadHistoryTable(enteredWONumber + "%");

								}
							}
							
							function commentFile(){
								getComments();
								workOrderCommentsDialog = new sap.m.Dialog({
									  title: "Enter Your Comments",contentWidth: "65rem",
										contentHeight: "40rem",
									  content: [vbox = new sap.m.FlexBox({
									    items: [
									        
									        workOrderExistingCommentInput = new sap.m.TextArea({wrap:'Soft', enable:false ,width:"260px",height:"300px"}),
									        workOrderNewCommentInput = new sap.m.TextArea({wrap:'Hard',placeholder: "Enter Comments...",width:"260px"}),
									        workOrderNewCommentButton = new sap.m.Button({text: 'Save',press:saveComments}).addStyleClass("buttonStyle"),
									        
									        

									    ],
									    direction:"Column",
									    justifyContent: sap.m.FlexJustifyContent.SpaceAround,
									    alignItems: sap.m.FlexAlignItems.Center,
									    fitContainer: true

									  })

									  ], beginButton: new sap.m.Button({text: "Close", press: function() {
									    workOrderCommentsDialog.close();
									  }})});
								

							}
							
							function saveComments() {
								  var newcomments   = workOrderNewCommentInput.getValue();
								if (sequenceId != null && newcomments != '') {
									
									
									  var existComment    = workOrderExistingCommentInput.getValue();;
									//  var newcommentssave  = newcomments.getValue().trim();
								
									var contextId = CONTEXT_OBJECT.ContextId;

									var commentsData = {};
									var createJSONData = {};
									commentsData.SequenceId = sequenceId;
									commentsData.Comment = newcomments;
									commentsData.ContextId = contextId;

									createJSONData.JSONEntityData = commentsData;

									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/shopfloor/CreateWOComments.xsjs",
												contentType : "application/json",
												data : JSON
														.stringify(createJSONData),
												dataType : "json",
												success : function(data) {

													var enteredcomment = newcomments;
													var append = sessionUserId
															.toString()
															+ " ["
															+ data
															+ "] "
															+ ": "
															+ newcomments

															+ "\n";
													workOrderExistingCommentInput.setValue(append+ "\n"	);
													sap.m.MessageToast.show("Comments Sucessfully Saved");
													workOrderNewCommentInput.setValue("");

												},
												error : function(response) {
													console.log(
															"Request Failed==>",
															response);
													if (response.responseText
															.indexOf('<html>') == -1)
														commentResponse
																.setText(JSON
																		.stringify(response.responseText));
													else
														commentResponse
																.setText("Invalid Service Name");
												},
											});
								}else{
									sap.m.MessageToast.show("Select unit or write Comments.");
								}

							
							}
							
							function getComments() {
								
								var viewData = {};
								viewData.EntityName = "WOApprovalComments";
								viewData.Condition = [ {
									ColumnName : "WOAH.SequenceId",
									Value : sequenceId
								} ];
								viewData.Projection = {
									Comment : true,
									CreationTime : true,
									ContextObj : {
										EmployeeName : true
									}
								};
								viewData.TimeZone    = [{ColumnName :"CreationTime"},{ColumnName :"ModifiedTime"}];
								viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
								$.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(viewData),
											dataType : "json",
											success : function(finalvalue) {
												console.log("sample",
														finalvalue.length);
												for (var i = 0; i < finalvalue.length; i++) {
													console.log("finalvalue",
															finalvalue);
												
													var enteredcomment = workOrderNewCommentInput.getValue();
													var datevalue = finalvalue[i].CreationTime;

													var splittedValue = datevalue
															.split("T")[0];
													var creationDate = new Date(
															splittedValue);
													console.log(creationDate);
													var append = finalvalue[i].ContextObj.EmployeeName
															+ " ["
															+ creationDate
																	.toDateString()
															+ "] "
															+ ": "
															+ finalvalue[i].Comment

															+ "\n";
													workOrderExistingCommentInput
															.setValue(append
																	+ "\n"
																	+ enteredcomment);
												}
											},
											error : function(response) {
												console.log("Request Failed==>",
														response);
												if (response.responseText
														.indexOf('<html>') == -1)
													console.log(JSON.stringify(response.responseText));
												else
													console.log("Invalid Service Name");
											},
										});

							}

							function loadHistoryTable(searchVal) {
								
								historyOrderNumberLabel.setVisible(true);
								historyOrderNumberTF.setVisible(true);
								cancelScreen.setVisible(true);

								workOrderTable.unbindAggregation();
								var viewData = {};

								viewData.EntityName = "WorkOrderApprovalHistory";
								viewData.OrderBy = [ {
									ColumnName : "CreationTime",
									Desc : true
								} ];
								if (searchVal != undefined && searchVal != null
										&& searchVal != "") {
									viewData.Condition = [ {
										ColumnName : "OrderNumber",
										Value : searchVal,
										ConType : "like"
									} ];
								} else {
									if (gobalOrderNumber == null) {
										viewData = null;
									} else {
										viewData.Condition = [ {
											ColumnName : "OrderNumber",
											Value : gobalOrderNumber
										} ];
									}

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
															&& data.length > 0) {
														var lotModel = new sap.ui.model.json.JSONModel();
														lotModel
																.setData({
																	WOApprovalHistoryRows : data
																});
														workOrderTable
																.setModel(lotModel);
														workOrderTable
																.bindAggregation(
																		"items",
																		{
																			path : "/WOApprovalHistoryRows",
																			template : woHistoryTemplate
																		});

													} else {
														sap.m.MessageToast
																.show("Invalid Order Number.");
													}

												}
											});
								}else
									{
									sap.m.MessageToast
									.show("Order Number is Empty");
									}

							}

							function loadTable() {

								workOrderTable.unbindAggregation();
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
								viewData.OrderBy = [ {
      								ColumnName : "CreationTime",
      								Desc : true
      							}];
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
														workOrderTable
																.setModel(lotModel);
														workOrderTable
																.bindAggregation(
																		"items",
																		{
																			path : "/WOApprovalRows",
																			template : workOrderTemplate
																		});

													}

												}
											});
								}

							}
							function initialiseTable() {
								

							}

							function approverWOAH() {

								if (gobalOrderNumber != null) {
									goButton.setEnabled(false);

									var createJSONData = {};
									createJSONData.cmd = "ApproveWOAH";
									createJSONData.OrderNumber = orderNumberTF
											.getValue();
									createJSONData.Status = "APPROVED";
									createJSONData.Serialized = serAllowedCB.getSelected();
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
											"ADD Comments", "Show History"];

								} else if (IS_WOAPPROVER) {
									actionItems = [ "Approve WorkOrder",
											"Request For Changes",
											"ADD Comments", "Show History"];

								} else if (IS_WOCREATOR) {
									actionItems = [ "Create New WorkOrder",
											"Submit WorkOrder", "ADD Comments",
											"Show History"];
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
									approverWOAH();
									break;
								case "Request For Changes":
									requestChangesWOAH();
									break;
								case "ADD Comments":
									commentFile();
									workOrderCommentsDialog.open();
									workOrderExistingCommentInput.setEditable(false);
									break;
								case "Show WorkFlow":

									break;
								case "Show History":
									if (gobalOrderNumber != null) {
									//	vbox.removeAllItems();
										historyLoad();
									} else {
										sap.m.MessageToast
												.show("Please Select Work Order and Continue.");
									}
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
						
							 function  verifyInputField(){
								 
									var lotQty = lotQuantityTF.getValue();

									var lotValidationRegex = /^\d+$/;
									
									if(lotQuantityTF.getValue()==0||lotQuantityTF.getValue().trim()===""&&lotQuantityTF.getValue().trim()===null){
										lotQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("Lot Quantity should not be empty or zero!");
										return false;	
									}
									if (lotValidationRegex.test(lotQty)) {
										lotQuantityTF.setValueState(sap.ui.core.ValueState.None);	
								
									}else{
										lotQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("This field should be Numeric !");
										return false;	
										
									}
									if(lotQuantityTF.getValue().length>7){
									    
									    	lotQuantityTF.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("This field length should be less than or equal to 7 number !");
								return false;
									}
									
									
									lotQuantityTF.setValueState(sap.ui.core.ValueState.Success);
									return true;
								 }
							
							 

							function createNewWorkOrders() {
								
									
								if (spObject != null && bomflag && spflag
										&& workflowflag && plflag) {
									if(verifyInputField()){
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
								}
								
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
 
										console.log("pARTdATE",partData)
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
