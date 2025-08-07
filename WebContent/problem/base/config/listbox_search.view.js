Array.prototype.removeValue = function(name, value) {
	var array = $.map(this, function(v, i) {
		return v["ConfigurationAttribute"][name] !== value ? null : v;
	});
	this.length = 0; // clear original array
	this.push.apply(this, array); // push all elements except the one we want
									// to delete
};

sap.ui
		.jsview(
				"problem.base.config.listbox_search",
				{

					getControllerName : function() {
						return "problem.base.config.listbox_search";
					},

					createContent : function(oController) {

						
						var selectedEntityType = configEntityType;

						
						var entityListTemplate = null;
						var existItems = [];
						var attributeType = "";
						attributeTypeConfigDB = new sap.ui.commons.DropdownBox(
								{
									maxPopupItems : 8
								});
						attributeTypeConfigDB.setPlaceholder("Select Object");

						var availableListBox;
						availableListBox = new sap.ui.commons.ListBox();
						var selectedListBox;
						;
						selectedListBox = new sap.ui.commons.ListBox();
						availableListBox.setWidth("160px");
						availableListBox.setHeight("205px");
						availableListBox.scrollToIndex(1);
						availableListBox.setAllowMultiSelect(true);

						selectedListBox.setWidth("160px");
						selectedListBox.setHeight("205px");
						selectedListBox.scrollToIndex(1);
						selectedListBox.setAllowMultiSelect(true);
						availableListBox.removeAllItems();
						selectedListBox.removeAllItems();

						
						/*************Search Box Implementation for Part Configuration Object******************/
						// this function is use to load search attributes. 
						var oSearch = new sap.ui.commons.SearchField({
							enableListSuggest : true,
							enableClear : true,
							startSuggestion : 0,
							search : function(oEvent) {

								var filterValue = oEvent.getParameter("query");
								if (filterValue != "") {

									loadListbox(filterValue+"%");

								} else {
									try{
										attributeTypeConfigDB.fireChange();
									}catch(exception)
									{
										
									}
								}

							},

							suggest : function(oEvent) {

								var filterValue = oEvent.getParameter("value");
								if (filterValue != "") {
									loadListbox(filterValue+"%");
								} else {
									try{
										attributeTypeConfigDB.fireChange();
									}catch(exception)
									{
										
									}
								}
							}
						});
						
						
						
						
						
						
						
						
						
						
						
						
						
						
						entityListTemplate = new sap.ui.core.ListItem({
							text : "{attriTypeComboModel>AttributeType}"
						});

						itemResponse = new sap.ui.commons.TextView({

							design : sap.ui.commons.TextViewDesign.H5
						});

						var configEditLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '800px',
									columns : 2,
									widths : [ '470px', '330px' ]
								});
						var nonStandardLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '325px',
									columns : 2,
									widths : [ '100px', '220px' ]
								});

						var listBoxLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '460px',
									columns : 3,
									widths : [ '170px', '65px', '215px' ]
								});
						
						var searchLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '310px',
									columns : 2,
									widths : [ '125px', '185px' ]
								});


						// creating and initializing check boxes and text fields

						
						var viewData = {};
						viewData.EntityName = "ConfigurationValues";
						viewData.Condition = [ {
							ColumnName : "EntityName",
							Value : configEntityName
						}, {
							ColumnName : "ConfigurationAttribute.EntityType",
							Value : selectedEntityType
						} ];

						viewData.Projection = {
							AttributeValues : true,
							ConfigurationAttribute : {
								AttributeName : true,
								AttributeType : true,
								Multiplicity : true
							}
						};
						viewData.OrderBy = [ {ColumnName : "AttributeValues",Desc:false}];
						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

									contentType : "application/json",
									data : JSON.stringify(viewData),
									dataType : "json",

									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
										console.log('AttributeTypeByMulEqNA-',
												data);

										var results = data;
										nonStandardLayout.removeAllRows();
										if (results != null
												&& results.length > 0) {
											for (var index = 0; index < results.length; index++) {
												if (results[index].AttributeType == "String") {
													var lable = sap.ui
															.getCore()
															.byId(
																	results[index].ConfigurationAttribute.AttributeName
																			+ "Lable");
													if (lable === undefined) {
														lable = new sap.ui.commons.Label(
																results[index].ConfigurationAttribute.AttributeName
																		+ "Lable",
																{
																	text : results[index].ConfigurationAttribute.AttributeName
																});
													} else {
														lable
																.setText(results[index].ConfigurationAttribute.AttributeName);
													}
													var textTF = sap.ui
															.getCore()
															.byId(
																	results[index].ConfigurationAttribute.AttributeName
																			+ "Config");
													if (textTF === undefined) {

														textTF = new sap.ui.commons.TextField(
																results[index].ConfigurationAttribute.AttributeName
																		+ "Config",
																{
																	change : UpdateTextFieldValue
																});
														textTF
																.setValue(results[index].AttributeValues);
													} else {
														textTF
																.setValue(results[index].AttributeValues);
													}
													nonStandardLayout
															.createRow(lable,
																	textTF);

												} else if (results[index].ConfigurationAttribute.AttributeType == "Boolean") {

													var checkBox = sap.ui
															.getCore()
															.byId(
																	results[index].ConfigurationAttribute.AttributeName
																			+ "Config");
													console.log("checkBox=",
															checkBox);
													if (checkBox === undefined) {
														checkBox = new sap.ui.commons.CheckBox(
																results[index].ConfigurationAttribute.AttributeName
																		+ "Config",
																{
																	text : results[index].ConfigurationAttribute.AttributeName,
																	checked : false,
																	change : updateCheckBoxValue
																});
													}

													if (results[index].AttributeValues == "true") {
														checkBox
																.setChecked(true);
													} else {
														checkBox
																.setChecked(false);
													}
													
													
													var checkMLC = new sap.ui.commons.layout.MatrixLayoutCell();
													checkMLC.setColSpan(2);
													checkMLC.addContent(checkBox);
												
													nonStandardLayout
															.createRow(
																	checkMLC);
												} else {
													console
															.log("Not Supported Type- "
																	+ results[index].ConfigurationAttribute.AttributeType);
												}

											}

										}

									},
									error : function(response) {
										console.log("Request Failed==>",
												response);

									},

								});
						// this function is use to update text fields.
						function UpdateTextFieldValue(event) {
							

							var value = event.getSource().getValue();
							var attrName = event.getSource().sId;
							var attrNameString = attrName.substring(0,
									attrName.length - 6);
							itemResponse.setText("Check box clicked and value="
									+ value);
							console.log("Check box clicked and value=" + value
									+ "--->" + attrNameString);
							var data = {};

							var createJSONData = {};
							data.ConfigurationName = configKeyGlobal;
							data.EntityName = configEntityName;
							data.AttributeName = attrNameString;
							data.EntityType = selectedEntityType;
							data.AttributeValues = value;

							createJSONData.JSONEntityData = data;

							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/configuration/SaveNonStandardObjectsService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(createJSONData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>", response);

											itemResponse.setText(response);

										},
										error : function(response) {
											console.log("Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												itemResponse
														.setText(JSON
																.stringify(response.responseText));
											else
												itemResponse
														.setText("Invalid Service Name");
										},

									});

						}
						// this function is use to update check box value.
						function updateCheckBoxValue(event) {
							

							var value = event.getSource().getChecked();
							var attrName = event.getSource().sId;
							var attrNameString = attrName.substring(0,
									attrName.length - 6);
							itemResponse.setText("Check box clicked and value="
									+ value);
							console.log("Check box clicked and value=" + value
									+ "--->" + attrNameString);
							var data = {};

							var createJSONData = {};
							data.ConfigurationName = configKeyGlobal;
							data.EntityName = configEntityName;
							data.AttributeName = attrNameString;
							data.EntityType = selectedEntityType;
							data.AttributeValues = String(value);

							createJSONData.JSONEntityData = data;

							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/configuration/SaveNonStandardObjectsService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(createJSONData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>", response);

											itemResponse.setText(response);

										},
										error : function(response) {
											console.log("Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												itemResponse
														.setText(JSON
																.stringify(response.responseText));
											else
												itemResponse
														.setText("Invalid Service Name");
										},

									});

						}

						// Loading Available Items list based on the selection
						// in
						// the combo box.

						attributeTypeConfigDB
								.attachChange(function() {
									attributeType = attributeTypeConfigDB
											.getValue();
									console
											.log("attributeTypeConfigDB fire event value="
													+ attributeType);
									selectedListBox.removeAllItems();
									// loading Pre-existing Items into Selected
									// Items
									// List
								

									var viewData = {};
									viewData.EntityName = "ConfigurationValues";
									viewData.Condition = [
											{
												ColumnName : "ConfigurationName",
												Value : configKeyGlobal
											},
											{
												ColumnName : "ConfigurationAttribute.EntityType",
												Value : selectedEntityType
											}, {
												ColumnName : "EntityName",
												Value : configEntityName
											},

									];
									viewData.Projection = {
										AttributeValues : true,
										ConfigurationAttribute : {
											AttributeType : true
										}
									};
									viewData.OrderBy = [ {ColumnName : "AttributeValues",Desc:false}];
									$
											.ajax({
												type : "POST",
												url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

												contentType : "application/json",
												data : JSON.stringify(viewData),
												dataType : "json",

												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
													console
															.log(
																	"getAttributeValuesByConfigurationName =",
																	data);

													data.removeValue(
															"AttributeType",
															attributeType);
													console
															.log(
																	"After  findAndRemoveOthers=",
																	data);
													var resultsValues = data;
													existItems = [];
													if (resultsValues != null
															&& resultsValues.length>0) {

														var AttrValuesString = resultsValues[0].AttributeValues;
														var AttrValuesArray = AttrValuesString
																.split(";");
														console
																.log(
																		"AttrValuesArray=",
																		AttrValuesArray);
														existItems = AttrValuesArray;
														//existItems.sort();
													//	AttrValuesArray.sort();
														for (var index = 0; index < AttrValuesArray.length; index++) {
															if (AttrValuesArray[index] != null
																	&& AttrValuesArray[index] != "")
																selectedListBox
																		.addItem(new sap.ui.core.ListItem(
																				{
																					text : AttrValuesArray[index]
																				}));
														}

													} else {
														existItems = [];
													}

													availableListBox
															.removeAllItems();
													// loading Non Standard
													// objects into available
													// list box also excluding
													// existing items.
													
													if (attributeType == "SHOPFLOOR ITEMS") {
														
														
														var shopfloorObjects=SHOPFLOOR_TREENODES.TreeNodes;
													
														var flag = null;
														for (var index = 0; shopfloorObjects.length > index; index++) {

															for (var index1 = 0; existItems.length > index1; index1++) {

																if (shopfloorObjects[index].Node == existItems[index1]) {
																	flag = "";
																	break;
																} else {
																	flag = shopfloorObjects[index].Node;
																}
															}
															
															if (flag == null
																	|| !flag == "")
																availableListBox
																		.addItem(new sap.ui.core.ListItem(
																				{
																					text : shopfloorObjects[index].Node
																				}));

														}
														
													}else
													{
													
													var viewData1 = {};
													viewData1.EntityName = "ConfigurationAttributes";
													viewData1.Condition = [
															{
																ColumnName : "AttributeType",
																Value : attributeType
															},
															{
																ColumnName : "EntityType",
																Value : selectedEntityType
															} ];
													/*viewData1.Projection = {
														ValueList : true
													};*/
													viewData1.OrderBy = [ {ColumnName : "ValueList",Desc:false}];
													$
															.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																contentType : "application/json",
																data : JSON
																		.stringify(viewData1),
																dataType : "json",

																beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																		data) {
																	var valueList = data;
																	console
																			.log(
																					"valueList Value ="+
																					valueList[0].ValueList);
																	if (valueList != null
																			&& valueList.length>0 && valueList[0].ValueList != undefined) {
																		var valueListArray = valueList[0].ValueList
																				.split(";");
																		console
																				.log(
																						"valueListArray=",
																						valueListArray);
																		var flag = null;
																		for (var index = 0; valueListArray.length > index; index++) {

																			for (var index1 = 0; existItems.length > index1; index1++) {

																				if (valueListArray[index] == existItems[index1]) {
																					flag = "";
																					break;
																				} else {
																					flag = valueListArray[index];
																				}
																			}
																			if (flag == null
																					|| !flag == "")
																				availableListBox
																						.addItem(new sap.ui.core.ListItem(
																								{
																									text : valueListArray[index]
																								}));

																		}
																	} else if (valueList != null
																			&& valueList[0].ValueList == undefined) {
																		// loading
																		// standard
																		// objects
																		// into
																		// available
																		// list
																		// box
																		// also
																		// excluding
																		// exist
																		// items.
																		console
																		.log(
																				"Loading Standard Objects..."+attributeType);
																		var isValidStdObject = true;
																		var oAttributeMapData = {};
																		oAttributeMapData.EntityName = attributeType;

																		switch (attributeType) {
																		case "ApplicationUser":
																			oAttributeMapData.Projection = {
																				UserId : "MemberName"
																			};
																			break;
																		case "Bom":
																			oAttributeMapData.Projection = {
																				BomName : true,
																				BomRevision : true
																			};
																			break;
																		case "Part":
																			oAttributeMapData.Projection = {
																				PartName : true,
																				PartRevision : true
																			};
																			break;
																		case "BomItem":
																			oAttributeMapData.Projection = {
																				BomItemName : "MemberName"
																			};
																			break;
																		case "Certification":
																			oAttributeMapData.Projection = {
																				CertificationName : "MemberName"
																			};
																			break;
																		case "Rule":
																			oAttributeMapData.Projection = {
																				RuleName : "MemberName"
																			};
																			
																			break;
																		case "Email":
																			oAttributeMapData.Projection = {
																				EmailName : "MemberName"
																			};
																			break;
																		case "CheckList":
																			oAttributeMapData.Projection = {
																				CheckListName : "MemberName"
																			};
																			break;
																		case "Configuration":
																			oAttributeMapData.Projection = {
																				ConfigurationName : "MemberName"
																			};
																			break;
																		case "Customer":
																			oAttributeMapData.Projection = {
																				CustomerName : true,
																				AddressType : true
																			};
																			break;
																		case "DataCollectionSet":
																		console.log("explore",configEntityType);
																			if(configEntityType=="Equipment")
																				{
																			oAttributeMapData.Projection = {
																				DcsName : "MemberName"
																			};
																			//oAttributeMapData.Condition =  [{ColumnName : "DcsType",Value : "Equipment"}];
																			
																				}else{
																					
																					oAttributeMapData.Projection = {
																							DcsName : "MemberName"
																						};
																						oAttributeMapData.Condition =  [{ColumnName : "DcsType",Value : "Unit"}];	
																				}
																			
																			break;
																		case "Equipment":
																			oAttributeMapData.Projection = {
																				EquipmentName : "MemberName"
																			};
																			break;
																		case "Factory":
																			oAttributeMapData.Projection = {
																				FactoryName : "MemberName"
																			};
																			break;

																		case "Operation":
																			oAttributeMapData.Projection = {
																				OperationName : "MemberName"
																			};
																			break;
																		case "PageDetails":
																			oAttributeMapData.Projection = {
																				PageDetailsName : "MemberName"
																			};
																			break;
																		case "Privileges":
																			oAttributeMapData.Projection = {
																				PrivilegesName : "MemberName"
																			};
																			break;
																		case "ProductionLine":
																			oAttributeMapData.Projection = {
																				ProductionLineName : "MemberName"
																			};
																			break;
																		case "ReasonCodes":
																			oAttributeMapData.Projection = {
																				ReasonCodesName : "MemberName"
																			};
																			break;
																		case "Roles":
																			oAttributeMapData.Projection = {
																				RolesName : "MemberName"
																			};
																			break;
																		case "WorkCenter":
																			oAttributeMapData.Projection = {
																				WorkCenterName : "MemberName"
																			};
																			break;

																		case "WorkflowStep":
																			oAttributeMapData.Projection = {
																				WorkflowId : "MemberName"
																			};
																			break;
																		case "Workflow":
																			oAttributeMapData.Projection = {
																				WorkflowName : "MemberName"
																			};
																			break;
																		case "WorkInstruction":
																			oAttributeMapData.Projection = {
																				WorkInstructionName : "MemberName"
																			};
																			break;
																		case "Specification":
																			oAttributeMapData.Projection = {
																				SpecificationName : "MemberName"

																			};
																			break;
																		case "EProcedure":
																			oAttributeMapData.Projection = {
																				EProcedureName : "MemberName"

																			};
																			break;
																		default:
																			isValidStdObject = false;

																		}
																		if (isValidStdObject) {
																			$
																					.ajax({
																						type : "POST",
																						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																						contentType : "application/json",
																						data : JSON
																								.stringify(oAttributeMapData),
																						dataType : "json",

																						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																								data) {
																							
																							
																							if(attributeType =="Bom")
																							{
																							data=getConfigCombinedKey(data,"BomName","BomRevision");
																							}
																							var flag = null;
																							for (var index = 0; data.length > index; index++) {
																								for (var index1 = 0; existItems.length > index1; index1++) {
																									if (data[index].MemberName == existItems[index1]) {
																										flag = "";
																										break;
																									} else {
																										flag = data[index].MemberName;
																									}
																								}
																								if (flag == null
																										|| !flag == "")
																									availableListBox
																											.addItem(new sap.ui.core.ListItem(
																													{
																														text : data[index].MemberName
																													}));

																							}
																						},
																						error : function(
																								response) {
																							console
																									.log(
																											"Request Failed==>",
																											response);

																						},

																					});
																		}

																	}

																},
																error : function(
																		response) {
																	console
																			.log(
																					"Request Failed==>",
																					response);

																},

															});
													}

												},
												error : function(response) {
													console
															.log(
																	"Request Failed==>",
																	response);

												},

											});
									

								});

						var addItemsButton = new sap.ui.commons.Button({

							press : addItemsToList,

						});
						addItemsButton.addStyleClass("tallButton");
						addItemsButton.setIcon("images/right_one.jpg");
						var addAllItemsButton = new sap.ui.commons.Button({

							press : addItemsToListAll,

						});
						addAllItemsButton.addStyleClass("tallButton");
						addAllItemsButton.setIcon("images/right_all.jpg");
						function addItemsToListAll() {
							// attributeTypeConfigDB.setEditable(false);
							processItems(availableListBox.getItems());
						}
						function addItemsToList() {
							// attributeTypeConfigDB.setEditable(false);
							processItems(availableListBox.getSelectedItems());
						}
						// this function is use to load selected entity configuration values.
						function processItems(items) {

							var itemString = "";
							if(attributeType == "Bom")
								{
								if( items.length==1)
									{
									for (var index = 0; index < items.length; index++) {
										if (items[index].getText() != "")
											{
											itemString = itemString
													+ items[index].getText() + ";";
											}
									}
									
									var existingItems=selectedListBox.getItems();
									if(existingItems.length>0)
										{
										processRemoveItems(existingItems);
										}
									
									}else
										{
										  mbox("WARNING","Select One Bom","Only one Bom could be selected for a Part");
										}
								}else
									{
									for (index = 0; index < items.length; index++) {
										if (items[index].getText() != "")
											itemString = itemString
													+ items[index].getText() + ";";
									}

									}
								
							
							
							var data = {};

							if (itemString != ""
									&& configKeyGlobal != selectedEntityType) {
								console.log('items-' + itemString);
								
								var createJSONData = {};
								data.ConfigurationName = configKeyGlobal;
								data.EntityName = configEntityName;
								data.AttributeType = attributeType;
								data.EntityType = selectedEntityType;
								data.AttributeValues = itemString;

								createJSONData.JSONEntityData = data;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/configuration/AddConfigurationItemsService.xsjs",

											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",

											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
												console.log("Result==>",
														response);

												if (response == true) {
													for (var index = 0; index < items.length; index++) {
														selectedListBox
																.addItem(new sap.ui.core.ListItem(
																		{
																			text : items[index]
																					.getText()
																		}));
														availableListBox
																.removeItem(items[index]);
													}
													itemResponse
															.setText("items was added.");
												} else {
													// alert('Server Response:'
													// + d);
													itemResponse
															.setText("item was not added.");
												}

											},
											error : function(response) {
												console.log(
														"Request Failed==>",
														response);
												if (response.responseText
														.indexOf('<html>') == -1)
													itemResponse
															.setText(JSON
																	.stringify(response.responseText));
												else
													itemResponse
															.setText("Invalid Service Name");
											},

										});

							} else {
								// alert('Please select any item and press add
								// button');
								itemResponse
										.setText("Please select any item and continue.");
							}

						}

						var removeItemButton = new sap.ui.commons.Button({

							press : removeItemsToList,

						});
						removeItemButton.addStyleClass("tallButton");
						removeItemButton.setIcon("images/left_one.jpg");
						var removeAllItemButton = new sap.ui.commons.Button({

							press : removeItemsToListAll,

						});
						removeAllItemButton.addStyleClass("tallButton");
						removeAllItemButton.setIcon("images/left_all.jpg");

						function removeItemsToListAll() {

							processRemoveItems(selectedListBox.getItems());
						}
						function removeItemsToList() {
							processRemoveItems(selectedListBox
									.getSelectedItems());
						}
						// this function is use to remove selected entity values.
						function processRemoveItems(items) {

							var allItemArray = [];
							var itemStringParam = "";
							var allItems = selectedListBox.getItems();
							var itemSelectFlag = false;
							if (allItems.length != items.length) {

								for (var index = 0; index < allItems.length; index++) {
									allItemArray[allItemArray.length] = allItems[index]
											.getText();
								}

								for (index = 0; index < items.length; index++) {
									removeIndex = allItemArray
											.indexOf(items[index].getText());
									if (removeIndex > -1) {
										itemSelectFlag = true;
										allItemArray.splice(removeIndex, 1);
									}

								}
								console.log("allItemArray=", allItemArray);
								for (index = 0; index < allItemArray.length; index++) {
									if (allItemArray[index] != null
											&& allItemArray[index] != "")
										itemStringParam = itemStringParam
												+ allItemArray[index] + ";";
								}

							} else {
								itemSelectFlag = true;

							}
							console.log("itemStringParam=", itemStringParam);
							var data = {};

							if (itemSelectFlag) {

								
								var createJSONData = {};
								data.ConfigurationName = configKeyGlobal;
								data.EntityName = configEntityName;
								data.AttributeType = attributeType;
								data.EntityType = selectedEntityType;
								data.AttributeValues = itemStringParam;

								createJSONData.JSONEntityData = data;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/configuration/RemoveConfigurationItemsService.xsjs",

											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",

											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
												console.log("Result==>",
														response);

												if (response == true) {
												//	items.sort();
													for (var index = 0; index < items.length; index++) {
														availableListBox
																.addItem(new sap.ui.core.ListItem(
																		{
																			text : items[index]
																					.getText()
																		}));
														
														selectedListBox
																.removeItem(items[index]);
													}
													itemResponse
															.setText("item was removed.");
												} else {
													itemResponse
															.setText("item was not removed.");
												}

											},
											error : function(response) {
												console.log(
														"Request Failed==>",
														response);
												if (response.responseText
														.indexOf('<html>') == -1)
													itemResponse
															.setText(JSON
																	.stringify(response.responseText));
												else
													itemResponse
															.setText("Invalid Service Name");
											},

										});

							} else {
								// alert('Please select any item and press add
								// button');
								itemResponse
										.setText("Please select any item and continue.");
							}

						}

						var availableItemsTV = new sap.ui.commons.TextView({
							text : "Available Items",
							design : sap.ui.commons.TextViewDesign.H4
						});
						var selectedItemsTV = new sap.ui.commons.TextView({
							text : "Selected Items",
							design : sap.ui.commons.TextViewDesign.H4
						});
						var emptyMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						// creating layout for available list box.
						availableListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						availableListBoxMLC.setRowSpan(4);
						availableListBoxMLC.addContent(availableListBox);
						// creating layout for selected list box.
						selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						selectedListBoxMLC.setRowSpan(4);
						selectedListBoxMLC.addContent(selectedListBox);
						
						if(selectedEntityType =="Part")
							{
							var searchLabel = new sap.ui.commons.Label({
								text : "Search By BomName:",
								

							});
							/*var searchBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							searchBoxMLC.setColSpan(2);
							searchBoxMLC.addContent(oSearch);
							var labelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							labelMLC.setColSpan(2);
							labelMLC.addContent(searchLabel);*/
							
							searchLayout.createRow(searchLabel,oSearch);
							var labelMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							labelMLC.setColSpan(2);
							labelMLC.addContent(searchLayout);
							listBoxLayout.createRow(attributeTypeConfigDB,labelMLC);
							}else
								{
								listBoxLayout.createRow(attributeTypeConfigDB);
								}
						
						listBoxLayout.createRow(availableItemsTV, emptyMLC,
								selectedItemsTV);
						listBoxLayout.createRow(availableListBoxMLC,
								addItemsButton, selectedListBoxMLC);

						listBoxLayout.createRow(addAllItemsButton);
						listBoxLayout.createRow(removeItemButton);
						listBoxLayout.createRow(removeAllItemButton);

						itemResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						itemResponseMLC.setColSpan(3);
						itemResponseMLC.addContent(itemResponse);
						listBoxLayout.createRow(itemResponseMLC);

						configEditLayout.createRow(listBoxLayout,
								nonStandardLayout);
						// Loading Items into Entity ComboBox
						var attriTypeComboModel = new sap.ui.model.json.JSONModel();
						
						var viewData = {};
						viewData.EntityName = "ConfigurationAttributes";
						viewData.Condition = [ {
							ColumnName : "EntityType",
							Value : selectedEntityType
						}, {
							ColumnName : "Multiplicity",
							Value : "[1..*]"
						} ];
						viewData.Projection = {
							AttributeName : true,
							AttributeType : true
						};
						viewData.OrderBy = [ {ColumnName : "AttributeName",Desc:false}];
						$
								.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

									contentType : "application/json",
									data : JSON.stringify(viewData),
									dataType : "json",

									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
										if (data != null && data.length > 0) {
											attriTypeComboModel.setData({
												attriNameCombo : data
											});
											sap.ui.getCore().setModel(
													attriTypeComboModel,
													"attriTypeComboModel");
											attributeTypeConfigDB
													.bindItems(
															"attriTypeComboModel>/attriNameCombo",
															entityListTemplate);
											attributeTypeConfigDB
													.setValue(data[0].AttributeType);
											console
													.log(
															"getAttributeTypeByMulNotEqNA=",
															data);
											try
											{
												attributeTypeConfigDB.fireChange();
											}catch(exception)
											{
												console.log("Ignore this Message="+exception.message);
											}
												
											

										}
									},
									error : function(response) {
										console.log("Request Failed==>",
												response);

									},

								});
						
						
						
						
						function loadListbox(filterValue)
						{
							var attributeType = attributeTypeConfigDB
									.getValue();
							console
									.log("attributeTypeConfigDB fire event value="
											+ attributeType);
					

											
						
																var oAttributeMapData = {};
																oAttributeMapData.EntityName = attributeType;
																oAttributeMapData.Projection = {
																		BomName : true,
																		BomRevision : true
																	};
																oAttributeMapData.Condition = [{ColumnName : "BomName",Value : filterValue,ConType:"like"}];
															
																	$
																			.ajax({
																				type : "POST",
																				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																				contentType : "application/json",
																				data : JSON
																						.stringify(oAttributeMapData),
																				dataType : "json",

																				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																						data) {
																					
																					
																					if(attributeType =="Bom")
																					{
																					data=getConfigCombinedKey(data,"BomName","BomRevision");
																					}
																					var flag = null;
																					availableListBox.removeAllItems();
																					for (var index = 0; data.length > index; index++) {
																						for (var index1 = 0; existItems.length > index1; index1++) {
																							if (data[index].MemberName == existItems[index1]) {
																								flag = "";
																								break;
																							} else {
																								flag = data[index].MemberName;
																							}
																						}
																						if (flag == null
																								|| !flag == "")
																							availableListBox
																									.addItem(new sap.ui.core.ListItem(
																											{
																												text : data[index].MemberName
																											}));

																					}
																				}

																			});
																
						}

						
						
						
						
						
						
						
						
						
						
						
						
						
						
						
						
						return configEditLayout;

					}
				});