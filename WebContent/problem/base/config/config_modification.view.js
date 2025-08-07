var attributeTypeConfigDB = null;

function getConfigCombinedKey(data,name,revision) {
							
							var resultArray=[];
							for (var index = 0; index < data.length; index++) {
								var result = "";
								
									result = data[index][name] +"__"+data[index][revision];

						
							resultArray[index]={MemberName:result};
							}
							return resultArray;
						}


sap.ui
		.jsview(
				"problem.base.config.config_modification",
				{
					getControllerName : function() {
						return "problem.base.config.config_modification";
					},
					createContent : function(oController) {
						var configNameCombo = null;
						var configNameComboLebel = null;

						var configEntityTypeLabel = null;
						var configEntityTypeCombo = null;
						var saveConfigButton = null;
						// var addNewConfigButton = null;
						var deleteConfigButton = null;
						var configModificationLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '800px',
									columns : 5,
									widths : [ '160px', '160px', '150px',
											'150px', '50px', '120px' ]
								});

						configNameFlag = true;
						configEntityTypeComboFlag = true;

						createConfigComponents();
						console.log("Configuration Components Initialized");

						if (configKeyGlobal != configEntityType) {

							console.log("Configuration Variable spitted");

							var tempValue = configKeyGlobal.split("..");
							if (tempValue.length == 2) {
								configEntityName = tempValue[0];
								configKeyGlobal = tempValue[1];
							} else if (tempValue.length == 1) {
								configEntityName = tempValue[0];
							}

							configEntityTypeCombo.setValue(configEntityName);
							configNameCombo.setValue(configKeyGlobal);
							console.log("Configuration Variable spitted");

							console.log("Configuration Layout setted");
							/*
							 * configNameCombo.fireChange();
							 */
						}
						setLayouts();
						
						
						
						function createConfigComponents() {

							configNameCombo = new sap.ui.commons.DropdownBox({
								maxPopupItems : 8
							});
							configNameCombo.setPlaceholder("Enter Config Name");
							configNameCombo
									.setTooltip("This field should be Alphabet or Numeric");
							configNameCombo.setEditable(true);
							configNameComboTemplate = new sap.ui.core.ListItem(
									{
										text : "{distinctConfig>ConfigName}"
									});
							configNameComboLebel = new sap.ui.commons.Label({
								text : "Configuration Name:",
								required : true,
								labelFor : "configNameCombo"
							});

							configEntityTypeLabel = new sap.ui.commons.Label({
								text : configEntityType + " Name:",
								labelFor : "configEntityTypeCombo"
							});

							configEntityTypeCombo = new sap.ui.commons.DropdownBox(
									{
										maxPopupItems : 8
									});
							configEntityTypeTemplate = new sap.ui.core.ListItem(
									{
										text : "{configEntityTypeModel>MemberName}"

									});

							configNameTemplate = new sap.ui.core.ListItem(
									{
										text : "{ConfigurationDistinctModel>ConfigurationName}"

									});

							var configEntityTypeModel = new sap.ui.model.json.JSONModel();
							/*
							 * $.get(capaService +"/"+
							 * configEntityType+"GroupMemberView",
							 * function(data) {
							 */
							var isValidStdObject = true;
							var oAttributeMapData = {};
							oAttributeMapData.EntityName = configEntityType;

							switch (configEntityType) {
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
								oAttributeMapData.Condition = [ {
									ColumnName : "PartType",
									Value : "PRODUCT",
									ConType : "or"
								}, {
									ColumnName : "PartType",
									Value : "SEMI-FINISHED",
									ConType : "or"
								} ];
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
								oAttributeMapData.Projection = {
									DcsName : "MemberName"
								};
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
							case "Label":
								oAttributeMapData.Projection = {
									LabelName : "MemberName"
								};
								break;
							case "Industry":
								oAttributeMapData.Projection = {
									IndustryName : "MemberName"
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

											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
												
												if(configEntityType =="Part")
													{
													data=getConfigCombinedKey(data,"PartName","PartRevision");
													}
												configEntityTypeModel.setData({
													configEntityTypeRows : data
												});
												console
														.log(
																'configEntityTypeModel=',
																configEntityTypeModel);

												sap.ui
														.getCore()
														.setModel(
																configEntityTypeModel,
																"configEntityTypeModel");

												configEntityTypeCombo
														.bindItems(
																"configEntityTypeModel>/configEntityTypeRows",
																configEntityTypeTemplate);

											}
										});
							}

							var ConfigurationDistinctModel = new sap.ui.model.json.JSONModel();
							/*
							 * $.get(capaService +"/ConfigurationDistinctView",
							 * function(data) {
							 */
							var viewData = {};
							viewData.EntityName = "Configuration";
							viewData.Projection = {
								ConfigurationName : true
							};
							viewData.OrderBy = [ {ColumnName : "ConfigurationName",Desc:false}];

							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											ConfigurationDistinctModel
													.setData({
														configNameList : data
													});

											sap.ui
													.getCore()
													.setModel(
															ConfigurationDistinctModel,
															"ConfigurationDistinctModel");

											configNameCombo
													.bindItems(
															"ConfigurationDistinctModel>/configNameList",
															configNameTemplate);

										},
										error : function(response) {
											console.log("Request Failed==>",
													response);

										},

									});

							// Create App User button
							saveConfigButton = new sap.ui.commons.Button({
								text : "Save Configuration",
								style : sap.ui.commons.ButtonStyle.Accept,
								press : createConfig
							});

							/*
							 * // Create App User button addNewConfigButton =
							 * new sap.ui.commons.Button({ text: "Add New",
							 * style: sap.ui.commons.ButtonStyle.Accept, press:
							 * addNewConfig});
							 */
							// Delete App User button
							deleteConfigButton = new sap.ui.commons.Button({

								text : "Delete  Configuration",
								style : sap.ui.commons.ButtonStyle.Accept,
								press : deleteConfig
							});

							configNameCombo
									.attachChange(function() {
									
										selectedConfigName = configNameCombo
												.getValue();
										configKeyGlobal = selectedConfigName;
										/*
										 * console.log("selectedCombo-" +
										 * selectedConfigName);
										 * listBoxMLC.removeAllContent();
										 * listBoxPenal=createPanelAndView("Group
										 * Items","problem.base.config.listbox");
										 * 
										 * listBoxMLC.addContent(listBoxPenal);
										 */

									});

							ServerResponse = new sap.ui.commons.TextView({

								design : sap.ui.commons.TextViewDesign.H5
							});

						}
						// this function is use to varify input fields.
						function verifyInputField() {
							if (!configNameFlag
									|| configNameCombo.getValue() == '') {
								configNameCombo
										.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR", "Config Name",
										ValidationMessages.ATA_0016_EMPTY);
								return false;
							} else if (!configEntityTypeComboFlag) {
								configEntityTypeCombo
										.setValueState(sap.ui.core.ValueState.Error);
								return false;
							}else if (configEntityTypeCombo.getValue() == '') {
								configEntityTypeCombo
								.setValueState(sap.ui.core.ValueState.Error);
								return false;
							}

							return true;
						}
						// this function is use to get date.
						function getDateAsMMDDYYYY() {
							var date = new Date();
							var monthValue;
							var dayValue;
							if (date.getMonth() < 9)
								monthValue = "0" + (date.getMonth() + 1);
							else
								monthValue = "" + date.getMonth();

							if (date.getDate() < 10)
								dayValue = "0" + date.getDate();
							else
								dayValue = "" + date.getDate();

							return monthValue + dayValue + date.getFullYear();

						}
						// this function is use to create configuration.
						function createConfig() {

							var data = {};
							var configName = configNameCombo.getValue();
							configKeyGlobal = configName;

							if (verifyInputField()) {

								var createJSONData = {};
								data.ConfigurationName = configName;
								data.EntityName = configEntityTypeCombo
										.getValue();
								configEntityName=data.EntityName;
								data.EntityType = configEntityType;
								data.AttributeValues = "";

								createJSONData.JSONEntityData = data;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/configuration/CreateConfigValuesService.xsjs",

											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",

											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
												console.log("Result==>",
														response);
												
												ServerResponse
														.setText(response);

												refrshConfigurationValues();

											},
											error : function(response) {
												console.log(
														"Request Failed==>",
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

										});

							} else {
								ServerResponse
										.setText("Please correct the input fields.");
							}

						}
						// this function is use to refresh configuration values.
						function refrshConfigurationValues() {
							
							
						   /*   configEntityType=configKeyGlobal;
						      console.log("configEntityType",configEntityType);*/
							
							var viewData = {};
							viewData.EntityName = "ConfigurationValues";
							viewData.Condition =  [{ColumnName : "ConfigurationAttribute.EntityType",Value : configEntityType}];
							viewData.Projection = {
								EntityName : true,
								ConfigurationName : true
							};
							
							viewData.OrderBy = [ {ColumnName : "EntityName",Desc:false}, {ColumnName : "ConfigurationName",Desc:false}];
							 console.log("configEntityType",configEntityType+"ConfigurationName",configKeyGlobal);
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/configuration/SelectDistinctByQueryService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {

											var combinedData = getCombinedKey(
													data, "ConfigName");

											var baseConfigModel = new sap.ui.model.json.JSONModel();
											baseConfigModel.setData({
												configRows : combinedData
											});
											var modelValue = "baseConfigModel"
													+ configEntityType;
											console.log("modelValue"
													+ modelValue);
											sap.ui.getCore()
													.setModel(baseConfigModel,
															modelValue);
											
											try
											{
												attributeTypeConfigDB.fireChange();
											}catch(exception)
											{
												console.log("Ignore this Message="+exception.message);
											}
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

									});

						}
						// this function is use to delete configuration.
						function deleteConfig() {

							var deleteJSONData = {};

							deleteJSONData.EntityName = "ConfigurationValues";

							var configName = configNameCombo.getValue();
							configKeyGlobal = configName;

							deleteJSONData.KeyData = {
								ConfigurationName : configName,
								EntityName : configEntityTypeCombo.getValue()
							};

							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/configuration/DeleteConfigValuesService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(deleteJSONData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											ServerResponse.setText(response);
											configNameCombo.setValue("");
											configEntityTypeCombo.setValue("");
											refrshConfigurationValues();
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

									});

							/*
							 * var data = {}; var configName =
							 * configNameCombo.getValue(); configKeyGlobal =
							 * configName;
							 * 
							 * data.configurationNameParam = configName;
							 * data.entityNameParam = configEntityTypeCombo
							 * .getValue(); data.sessionUserName =
							 * sessionUserId;
							 * 
							 * capaModel .create( "/deleteConfigurationValues",
							 * data, null,
							 *  // Dispay the response for the // action
							 * function(d, response) { if (typeof d ===
							 * "undefined") {
							 * 
							 * ServerResponse .setText("Server response
							 * undefined.Please check with Admin"); console
							 * .log( "Inside undefined loop and error=",
							 * response); } else {
							 *  // alert('Server Response:' // + d);
							 * ServerResponse.setText(d); configNameCombo
							 * .setValue(""); configEntityTypeCombo
							 * .setValue("");
							 *  $ .get( capaService +
							 * "/getCombinedConfigName(entityTypeParam='" +
							 * configEntityType + "')", function( data) { var
							 * baseConfigModel = new
							 * sap.ui.model.json.JSONModel(); baseConfigModel
							 * .setData({ configRows : data.d.results }); var
							 * modelValue = "baseConfigModel" +
							 * configEntityType; console .log("modelValue" +
							 * modelValue); sap.ui .getCore() .setModel(
							 * baseConfigModel, modelValue);
							 *  }, "json");
							 *  } }, function(response) { ServerResponse
							 * .setText(errerMessage(response)); });
							 */

						}
                        // this function is use to set layout for configuration.
						function setLayouts() {

							configModificationLayout.createRow(
									configEntityTypeLabel,
									configEntityTypeCombo);
							configModificationLayout.createRow(
									configNameComboLebel, configNameCombo);
							configModificationLayout.createRow(
									saveConfigButton, deleteConfigButton);
							listBoxPenal = createPanelAndView("Group Items",
									"problem.base.config.listbox_search");
							listBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							listBoxMLC.setColSpan(6);
							listBoxMLC.addContent(listBoxPenal);
							configModificationLayout.createRow(listBoxMLC);
							

							serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							serverResponseMLC.setColSpan(4);
							serverResponseMLC.addContent(ServerResponse);
							configModificationLayout
									.createRow(serverResponseMLC);

						}

						
						configEntityTypeCombo
						.attachChange(function() {
							configEntityName = configEntityTypeCombo
									.getValue();
						});
						
						configNameCombo
						.attachChange(function() {
							configKeyGlobal = configNameCombo
									.getValue();
						});
						return configModificationLayout;
					}
				});
