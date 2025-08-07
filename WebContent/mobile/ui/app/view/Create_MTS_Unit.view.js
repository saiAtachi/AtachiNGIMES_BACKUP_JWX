sap.ui
		.jsview(
				"app.view.Create_MTS_Unit",
				{

					getControllerName : function() {
						return "app.view.Create_MTS_Unit";
					},
					createContent : function(oController) {
						
						
						/* Initialising local variables*/
						
						var selectPartCombo = null;
						var allowStock = null;
						var orderNumberTF = null;
						var unitNumberTF = null;
						var prefix = "";
						var bomflag = false;
						var spflag = false;
						var workflowflag = false;

						var workflowNameValue = null;
						var bomValue = null;
						var mtsOrderLabel = null;
						var createUnitButton = null;
						var partnumberLabel = null;
						var unitNumberLabel = null;

						var MONTHS_CONSTANT = [ "Jan", "Feb", "Mar", "Apr",
								"May", "Jun", "Jul", "Aug", "Sep", "Oct",
								"Nov", "Dec" ];
						
						
						/* Creating Create MTS Unit Page*/
						var rPage = new sap.m.Page({
							
							 title:"Create MTS Unit ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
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
						
						
						
						/* Initialising Page Controls*/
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

												allowStock = new sap.m.CheckBox(
														{
															width : '250px',
															text : "Allow Manufactured-to-stock "
														})
														.addStyleClass("sapMCheckBox"),
												CheckManufacturedToStock(),
												mtsOrderLabel = new sap.m.Text(
														{
															text : "MTS Order Number "
														})
														.addStyleClass("label1"),
												orderNumberTF = new sap.m.Input(
														{
															width : '250px'
														}),
												setOrderNumber(),
												unitNumberLabel = new sap.m.Text(
														{
															text : "Unit Number "
														})
														.addStyleClass("label1"),
												unitNumberTF = new sap.m.Input(
														{
															width : '250px'
														}),
												setUnitNumber(),

												createUnitButton = new sap.m.Button(
														{
															text : 'Create Unit',
															type : sap.m.ButtonType.Accept,
															press : createUnit
														})
														.addStyleClass("buttonStyle"),

										],
										justifyContent : sap.m.FlexJustifyContent.Start,
										alignItems : sap.m.FlexAlignItems.Center
									});
							
							
							/* This function will take the necessary input sand create the Unit*/
							function createUnit() {
								if (bomflag && spflag && workflowflag) {

									var partValue = selectPartCombo
											.getSelectedItem().getText();
									var partArray = partValue.split("__");
									var bomArray = bomValue.split("__");
									if (partArray.length == 2
											&& bomArray.length == 2) {
										var viewData = {};
										viewData.BomName = bomArray[0];
										viewData.BomRevision = bomArray[1];
										viewData.PartName = partArray[0];
										viewData.PartRevision = partArray[1];
										viewData.OrderNumber = orderNumberTF
												.getValue();
										viewData.Prefix = prefix;
										viewData.ContextId = CONTEXT_OBJECT.ContextId;
										viewData.WorkflowName = workflowNameValue.WorkflowName;
										createUnitButton.setEnabled(false);
										$
												.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/CreateUnitByForm.xsjs",

													contentType : "application/json",
													data : JSON
															.stringify(viewData),
													dataType : "json",

													success : function(response) {
														console.log(
																"Result==>",
																response);
														createUnitButton
																.setEnabled(true);
														if (response == "BomItemNotAvailable") {
															sap.m.MessageToast
																	.show("Bom Items not aviliable with the configured Bom in Configuration Tab node-Part");
														} else {
															sap.m.MessageToast
																	.show("Unit Created and Queued Successfully for "
																			+ JSON
																					.stringify(response));

															unitNumberTF
																	.setValue(response);
														}

													}
												});
									} else {
										serverResponse
												.setText("Seleted Part or Linked Bom not valid.");
									}
								} else {
									sap.m.MessageToast.show("Bom Info : "
											+ bomflag
											+ ", Specification Info : "
											+ spflag + ", Workflow Info : "
											+ workflowflag);
								}

							}
							/* This function will invoked whenever Part Number Combo Box item Changed and it verify BOM and Specification details*/
							var PartData = null;
							selectPartCombo
									.attachChange(function() {
										bomflag = false;
										spflag = false;
										workflowflag = false;
										createUnitButton.setEnabled(false);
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

																bomflag = true;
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

										for (var i = 0; i < PartData.length; i++) {
											if (selectPartCombo
													.getSelectedItem()
													.getText() == (PartData[i].PartName
													+ "__" + PartData[i].PartRevision)) {

												if (PartData[i].SpecificationName != undefined
														&& PartData[i].SpecificationName != null
														&& PartData[i].SpecificationName.SpecificationName != undefined) {
													var spName = PartData[i].SpecificationName.SpecificationName;
													var spData = {};
													spData.EntityName = "Specification";
													spData.Condition = [ {
														ColumnName : "SpecificationName",
														Value : spName,

													} ];
													spData.Projection = {
														WorkFlowName : true,

													};
													$
															.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																contentType : "application/json",
																data : JSON
																		.stringify(spData),
																dataType : "json",

																success : function(
																		data) {
																	createUnitButton
																			.setEnabled(true);
																	if (data.length > 0) {
																		workflowNameValue = data[0].WorkFlowName;

																		workflowflag = true;
																	} else {
																		sap.m.MessageToast
																				.show("WorkflowName was not available for the avaliable Specification in the Part and Please configure it in Designer Tab(Specification).");
																	}

																}

															});

													spflag = true;
												} else {
													sap.m.MessageToast
															.show("SpecificationName was not available for the selected Part and Please configure it in Designer Tab(Part).");
												}

											}
										}

									});
							/* This function will create new OrderNumber based on ManufacturedToStockOrder Flag either Hourly/Daily*/
							function setOrderNumber() {
								orderNumberTF.setEnabled(false);
								var date = new Date();
								var day = date.getDate();
								var monthIndex = date.getMonth();
								var year = date.getFullYear();

								if (ACTIVE_CONFIGURATION_OBJ.ManufacturedToStockOrder == "Hourly") {
									orderNumberTF.setValue(day
											+ MONTHS_CONSTANT[monthIndex]
											+ year + date.getHours());
								} else {
									orderNumberTF.setValue(day
											+ MONTHS_CONSTANT[monthIndex]
											+ year);
								}
							}
							/* This function will set AllowManufacturedToStock Check box values*/
							function CheckManufacturedToStock() {
								if (ACTIVE_CONFIGURATION_OBJ.AllowManufacturedToStock == "TRUE") {
									allowStock.setSelected(true);
								} else {
									allowStock.setSelected(false);
								}
							}
							/* This function will load Parts with PartType Semi-finished/Product*/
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
									UOM:true,
									PartRevision : true,
									SpecificationName : {
										SpecificationName : true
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
													PartData = data;
													for (var i = 0; i < data.length; i++) {
														if(data[i].UOM =="EACH")
														{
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
							
							/* This function will set the sample UnitNumber based on Configured Prepix*/
							function setUnitNumber() {
								unitNumberTF.setEnabled(false);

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

														unitNumberTF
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
