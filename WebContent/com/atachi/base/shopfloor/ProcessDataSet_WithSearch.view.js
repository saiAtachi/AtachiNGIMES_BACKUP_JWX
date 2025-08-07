/*var sessionUserId = "admin";
SHOPFLOOR_OPERATION_NAME='Receiving';*/
ValidationRegex = {
	ATA_201_ALPHA_NUMERIC : /^[a-z0-9._ ]*$/i,
	ATA_202_NUMERIC : /^[0-9 ]*$/,
	ATA_203_ALPHABETS : /^[a-z ]*$/i,
	ATA_204_EMAIL : /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
	ATA_205_FLOAT : /(\d{1,2}\.(?=\d{1,2}))/,
	ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION : /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
	// ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-.
	// ]?([0-9]{6})$/,
	ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?[0-9 ]*$/,
};
sap.ui.jsview("com.atachi.base.shopfloor.ProcessDataSet", {
	getControllerName : function() {
		return "com.atachi.base.shopfloor.ProcessDataSet";
	},
	createContent : function(oController) {
		try {
			var recipesMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			var layout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1070px',
				columns : 8,
				widths : [ '200px', '200px', '200px', '200px', '200px', '30px', '30px', '10px' ]

			});
			var setNameCommon = null;
			var commonActionName = null;
			var layoutInner = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1060px',
				columns : 7,
				widths : [ '200px', '200px', '200px', '200px', '200px', '30px', '30px' ]

			});
			var unitNumberTF = new sap.ui.commons.TextField();
			
			var unitNumberTFLabel = new sap.ui.commons.Label({
				text : "Unit Number :"
			});
			var serverResponse = new sap.ui.commons.TextView({

				design : sap.ui.commons.TextViewDesign.H5
			});

			var batchNumberValue = null;

			var dataMap = {};
			var PDSSetArray = [];
			var searchHistoryButton = new sap.ui.commons.Button({
				text : "Search PDS",
				style : sap.ui.commons.ButtonStyle.Accept,
				press : function() {
					batchNumberValue = unitNumberTF.getValue();
					if (batchNumberValue != null && batchNumberValue != "") {

						var viewData = {};
						viewData.EntityName = "ProcessDataSetAttribute";
						viewData.Condition = [ {
							ColumnName : "ProcessStep",
							Value : SHOPFLOOR_OPERATION_NAME
						} ];
						viewData.OrderBy = [ {
							ColumnName : "PDSSet",
							Desc : false
						} ];
						viewData.schemaName = schemaPackName;
						viewData.cdsName = cdsName;
						$.ajax({
							type : "POST",
							url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

							contentType : "application/json",
							data : JSON.stringify(viewData),
							dataType : "json",

							beforeSend : function(data) {
								sap.ui.core.BusyIndicator.show(0);
							},
							complete : function(data) {
								sap.ui.core.BusyIndicator.hide();
							},
							success : function(data) {
								layoutInner.removeAllRows();
								PDSSetArray = [];
								if (data != null && data.length > 0) {
									var tmpSet = data[0].PDSSet;
									var pdsObject = {};
									var pdsItemArr = [];

									for (var indexSet = 0; indexSet < data.length; indexSet++) {

										if (tmpSet == data[indexSet].PDSSet) {

											if (data[indexSet].IsHeaderText!=='True') {
												pdsItemArr[pdsItemArr.length] = data[indexSet];
											} else {
												pdsObject.HeaderObject = data[indexSet].AttributeName;
											}
										} else {
											pdsObject.Items = pdsItemArr;
											PDSSetArray[PDSSetArray.length] = pdsObject;
											pdsObject = {};
											pdsItemArr = [];
											if (data[indexSet].IsHeaderText!=='True') {
												pdsItemArr[pdsItemArr.length] = data[indexSet];
											} else {
												pdsObject.HeaderObject = data[indexSet].AttributeName;
											}
											tmpSet = data[indexSet].PDSSet;
										}

									}
									pdsObject.Items = pdsItemArr;
									PDSSetArray[PDSSetArray.length] = pdsObject;

									console.log("All PDS Items gropedBy Set=", PDSSetArray);

									for (var rootIndex = 0; rootIndex < PDSSetArray.length; rootIndex++) {
										var pdsItemLayout = new sap.ui.commons.layout.MatrixLayout({
											width : '740px',
											columns : 4,
											widths : [ '160px', '160px', '160px', '160px' ]

										});
										var setName = "";
										var modifiedPDS = PDSSetArray[rootIndex].Items;
										if (PDSSetArray[rootIndex].HeaderObject) {
											var tvHeader = new sap.ui.commons.TextView({

												design : sap.ui.commons.TextViewDesign.H5
											});
											tvHeader.setText(PDSSetArray[rootIndex].HeaderObject);
											var pdsItemDataMLC = new sap.ui.commons.layout.MatrixLayoutCell();
											pdsItemDataMLC.setColSpan(4);
											pdsItemDataMLC.addContent(tvHeader);
											pdsItemLayout.createRow(pdsItemDataMLC);

											console.log("Header added ", PDSSetArray[rootIndex].HeaderObject);
										}
										dataMap[setName] = rootIndex;
										for (var index = 0; index < modifiedPDS.length; index++) {
											setName = modifiedPDS[index].PDSSet;
											dataMap[setName] = rootIndex;
											if (modifiedPDS[index].AttributeName != undefined && modifiedPDS[index].AttributeName != "") {

												var label = new sap.ui.commons.Label().setText(modifiedPDS[index].AttributeName);
												var textTF = null;

												var attrNameString = modifiedPDS[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0,100);
												
												attrNameString = attrNameString + modifiedPDS[index].PDSSet;
												var textTF = sap.ui.getCore().byId(attrNameString);

												if (textTF == undefined || textTF == null) {
													if (modifiedPDS[index].AttributeType == "LocalDate") {
														textTF = new sap.ui.commons.DatePicker(attrNameString, {
															width : "10em",
															value : {
																path : "/dateValue",
																type : new sap.ui.model.type.Date({
																	pattern : "yyyy-MM-dd"
																})
															}
														});

													} else {
														textTF = new sap.ui.commons.TextField(attrNameString);

													}
												} else {
													textTF.destroy();
													if (modifiedPDS[index].AttributeType == "LocalDate") {
														textTF = new sap.ui.commons.DatePicker(attrNameString, {
															width : "10em",
															value : {
																path : "/dateValue",
																type : new sap.ui.model.type.Date({
																	pattern : "yyyy-MM-dd"
																})
															}
														});

													} else {
														textTF = new sap.ui.commons.TextField(attrNameString);

													}
												}
												
												var lableMLC = new sap.ui.commons.layout.MatrixLayoutCell();
												lableMLC.setColSpan(3);
												lableMLC.setHAlign(sap.ui.commons.layout.HAlign.Right);
												lableMLC.addContent(label);
												
												pdsItemLayout.createRow(lableMLC, textTF);
												console.log("PDS Item add ", attrNameString);
											}

										}

										var completePDSButton = new sap.ui.commons.Button({
											text : "Complete " + setName,
											style : sap.ui.commons.ButtonStyle.Accept,
											press : function() {
												saveProcessData(this.getText().substring(9, this.getText().length));
											}
										});

										var startPDSButton = new sap.ui.commons.Button({
											text : "Start " + setName,
											style : sap.ui.commons.ButtonStyle.Accept,
											press : function() {
												startProcessData(this.getText().substring(6, this.getText().length));
											}
										});

										var eSignPDSButton = new sap.ui.commons.Button({
											text : "E Sign " + setName,
											style : sap.ui.commons.ButtonStyle.Accept,
											press : function() {
												ESignProcessData(this.getText().substring(7, this.getText().length));
											}
										});

										var checkPDSButton = new sap.ui.commons.Button({
											text : "Check " + setName,
											style : sap.ui.commons.ButtonStyle.Accept,
											press : function() {
												checkProcessData(this.getText().substring(6, this.getText().length));
											}
										});
										var serverResponseTV = sap.ui.getCore().byId("TV" + setName);
										if (serverResponseTV == undefined)
											serverResponseTV = new sap.ui.commons.TextView("TV" + setName, {

												design : sap.ui.commons.TextViewDesign.H5
											});
										serverResponseTV.setText("");

										var serverResponseTVMLC = new sap.ui.commons.layout.MatrixLayoutCell();
										serverResponseTVMLC.setColSpan(7);
										serverResponseTVMLC.addContent(serverResponseTV);
										pdsItemLayout.createRow(serverResponseTVMLC);

										pdsItemLayout.createRow(startPDSButton, completePDSButton, eSignPDSButton, checkPDSButton);

										var panel = new sap.ui.commons.Panel();
										panel.setText(setName);
										panel.addContent(pdsItemLayout);
										var pdsItemMLC = new sap.ui.commons.layout.MatrixLayoutCell();
										pdsItemMLC.setColSpan(7);
										pdsItemMLC.addContent(panel);
										layoutInner.createRow(pdsItemMLC);
									}

								} else {

									serverResponse.setText("There are no PDS attributes for Receving");
								}
							},
							error : function(response) {
								console.log("Request Failed==>", response);
								if (response.responseText.indexOf('<html>') == -1)
									serverResponse.setText(JSON.stringify(response.responseText));
								else
									serverResponse.setText("Invalid Service Name");
							}

						});

					} else {
						console.log("Data not found!!!");

					}

				}

			});

			function startProcessData(setNameValue) {
				var serverTV = sap.ui.getCore().byId("TV" + setNameValue);
				serverTV.setText("");
				var createJSONData = {};
				var data = {};
				data.SetName = setNameValue;
				data.BatchNumber = batchNumberValue;
				data.ProcessStep = SHOPFLOOR_OPERATION_NAME;
				data.CreatedBy = sessionUserId;
				createJSONData.JSONEntityData = data;
				createJSONData.KeyData = {
					SetName : setNameValue,
					BatchNumber : batchNumberValue,
					ProcessStep : SHOPFLOOR_OPERATION_NAME
				};
				createJSONData.Action = "Start";
				createJSONData.schemaName = schemaPackName;
				createJSONData.cdsName = cdsName;
				$.ajax({
					type : "POST",
					url : "/"+schemaPackName+"/xsds/shopfloor/AddOrUpdatePDSTime.xsjs",

					contentType : "application/json",
					data : JSON.stringify(createJSONData),
					dataType : "json",

					beforeSend : function(data) {
						sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(response) {
						console.log("Result==>", response);

						serverTV.setText(response);

					}
				});

			}

			function checkProcessData(setNameValue) {
				setNameCommon = setNameValue;
				commonActionName = "CheckedBy"
				if (!rememberCheckBox.getChecked()) {
					eSignUserTF.setValue("");
					eSignPasswordTF.setValue("");

				}
				eSignResponseTV.setText("");
				eSigDialog.open();
			}

			function ESignProcessData(setNameValue) {
				setNameCommon = setNameValue;
				commonActionName = "CreatedBy"
				if (!rememberCheckBox.getChecked()) {
					eSignUserTF.setValue("");
					eSignPasswordTF.setValue("");

				}
				eSignResponseTV.setText("");
				eSigDialog.open();
			}
			function saveProcessData(setNameValue) {
				var d = setNameValue.trim();
				console.log(setNameValue, dataMap);
				
				
				
				var pdsItemsDataArray = [];
				var pdsItemsData = {
					Key : "HeaderText",
					Value : PDSSetArray[dataMap[d]].HeaderObject
				};
				pdsItemsDataArray[pdsItemsDataArray.length] = pdsItemsData;
				
				
				var pdsData = PDSSetArray[dataMap[d]].Items;
				var saveFlag = true;
				if(pdsData!==undefined)
				{
				
				var serverTV = sap.ui.getCore().byId("TV" + setNameValue);
				serverTV.setText("");
				for (var index = 0; index < pdsData.length; index++) {
					var cureentDCSObj = pdsData[index];
					//alert(str.replace(/[^a-zA-Z0-9 ]/g, ""));
					var attributeNameId = pdsData[index].AttributeName.replace(/[^a-zA-Z0-9]/g, "").substring(0,100);
					
					var attributeName = cureentDCSObj.AttributeName;
					attributeNameId = attributeNameId + pdsData[index].PDSSet;

					var attributeType = cureentDCSObj.AttributeType;
					if (attributeName != null && attributeName != "") {

						var textTF = sap.ui.getCore().byId(attributeNameId);
						ItemValue = textTF.getValue();
						console.log("ItemValue", ItemValue);
						if (ItemValue != '') {
							if (ItemValue != null && ItemValue != "") {
								switch (attributeType) {
								case "String":
									if (ItemValue.length <= cureentDCSObj.Length) {
										pdsItemsData = {
											Key : attributeName,
											Value : ItemValue
										};
									} else {
										textTF.setValueState(sap.ui.core.ValueState.Error);
										serverTV.setText(cureentDCSObj.Length + " characters only allowed for " + attributeName);
										saveFlag = false;
									}
									break;
								case "Integer":
									if (ItemValue.match(ValidationRegex.ATA_202_NUMERIC)) {
										var currentValue = parseInt(ItemValue);
										var lowVal = cureentDCSObj.LowerLimit;
										var upVal = cureentDCSObj.UpperLimit;
										pdsItemsData = {
											Key : attributeName,
											Value : ItemValue
										};
										textTF.setValueState(sap.ui.core.ValueState.OK);
										/*
										 * if (currentValue >= lowVal &&
										 * currentValue <= upVal) {
										 * textTF.setValueState(sap.ui.core.ValueState.OK); }
										 * else {
										 * textTF.setValueState(sap.ui.core.ValueState.Error);
										 * serverResponse.setText("Please enter
										 * integer value with in "); saveFlag =
										 * false; }
										 */

									} else {
										textTF.setValueState(sap.ui.core.ValueState.Error);
										serverTV.setText("Please enter integer value");
										saveFlag = false;
									}

									break;

								default:
									console.log("Problem in the dataType= " + attributeType + " and its name = " + attributeName);

								}
							}
						} else {
							textTF.setValueState(sap.ui.core.ValueState.Error);

							saveFlag = false;
							serverTV.setText("Please Correct input Fields");

						}

					}
					pdsItemsDataArray[pdsItemsDataArray.length] = pdsItemsData;
				}

				if (saveFlag) {

					var createJSONData = {};
					var data = {};

					data.SetName = setNameValue;
					data.BatchNumber = batchNumberValue;
					data.ProcessStep = SHOPFLOOR_OPERATION_NAME;
					data.CreatedBy = sessionUserId;
					createJSONData.PDSdata = pdsItemsDataArray;

					createJSONData.JSONEntityData = data;
					createJSONData.KeyData = {
						SetName : setNameValue,
						BatchNumber : batchNumberValue,
						ProcessStep : SHOPFLOOR_OPERATION_NAME
					};
					createJSONData.schemaName = schemaPackName;
					createJSONData.cdsName = cdsName;
					$.ajax({
						type : "POST",
						url : "/"+schemaPackName+"/xsds/shopfloor/AddOrUpdatePDSTime.xsjs",

						contentType : "application/json",
						data : JSON.stringify(createJSONData),
						dataType : "json",

						beforeSend : function(data) {
							sap.ui.core.BusyIndicator.show(0);
						},
						complete : function(data) {
							sap.ui.core.BusyIndicator.hide();
						},
						success : function(response) {
							console.log("Result==>", response);

							serverTV.setText(response);

						}
					});

				}
			}
			}

			var eSignResponseTV = new sap.ui.commons.TextView();
			var eSigDialog = new sap.ui.commons.Dialog();
			eSigDialog.setKeepInWindow(true);

			eSigDialog.setWidth("500px");
			eSigDialog.setHeight("200px");

			eSigDialog.addButton(buttonClose);
			function closeDialog(oControlEvent) {
				oControlEvent.getSource().getParent().close();

			}

			var buttonClose = new sap.ui.commons.Button({
				text : "Close",
				style : sap.ui.commons.ButtonStyle.Accept,
				press : closeDialog
			});

			eSigDialog.setDefaultButton(buttonClose);

			var eSignUserLabel = new sap.ui.commons.Label({
				text : "User ID :",
				labelFor : "eSignUserTF"
			});
			eSignUserTF = new sap.ui.commons.TextField();

			var eSignPasswordLabel = new sap.ui.commons.Label({
				text : "Password :",
				labelFor : "eSignPasswordTF"
			});
			var eSignPasswordTF = new sap.ui.commons.PasswordField({
				change : function() {
					eSignButton.focus();
				}
			});
			var eSignButton = new sap.ui.commons.Button({
				style : sap.ui.commons.ButtonStyle.Accept,
				text : "Sign In"
			});
			// creating layout for dialog box.
			var rememberCheckBox = new sap.ui.commons.CheckBox({
				checked : false,
				text : "Remember Me"
			});
			// creating layout for dialog box.
			var eSigDialogLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '470px',
				columns : 3,
				widths : [ '150px', '160px', '160px' ]
			});
			eSigDialog.addContent(eSigDialogLayout);

			eSigDialogLayout.removeAllRows();
			eSignUserTF.setValue("");
			eSignPasswordTF.setValue("");
			eSignResponseTV.setText("");
			eSigDialog.setTitle("Electronic Signature Required");
			eSigDialogLayout.createRow(eSignUserLabel, eSignUserTF);
			eSigDialogLayout.createRow(eSignPasswordLabel, eSignPasswordTF);
			eSigDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), eSignButton, rememberCheckBox);
			var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell().setColSpan(3);
			eSigDialogLayout.createRow(eSignResponseCell.addContent(eSignResponseTV));

			function authorizeMaterial(setNameValue) {
				setNameCommon = setNameValue;
				if (!rememberCheckBox.getChecked()) {
					eSignUserTF.setValue("");
					eSignPasswordTF.setValue("");

				}
				eSignResponseTV.setText("");
				eSigDialog.open();

			}
			var partMasterKey = null;
			eSignButton.attachPress(function() {
				var eSignData = {};
				var userid = eSignUserTF.getValue();
				var password = eSignPasswordTF.getValue();

				if (userid == '') {
					eSignResponseTV.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);

				} else {
					if (password == '') {
						eSignResponseTV.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
					} else {
						eSignData.UserId = userid;
						eSignData.Password = password;
						eSignData.ESign = true;
						eSignData.schemaName = schemaPackName;
						eSignData.cdsName = cdsName;
						$.ajax({
							type : "POST",
							url : "/"+schemaPackName+"/xsds/login/loginService.xsjs",

							contentType : "application/json",
							data : JSON.stringify(eSignData),
							dataType : "json",

							beforeSend : function(data) {
								sap.ui.core.BusyIndicator.show(0);
							},
							complete : function(data) {
								sap.ui.core.BusyIndicator.hide();
							},
							success : function(response) {
								console.log("Result==>", response);
								console.log("Esign Respose: ", response);
								eSignResponseTV.setText("Esign Respose: " + response);

								var serverTV = sap.ui.getCore().byId("TV" + setNameCommon);
								serverTV.setText("");
								if (typeof response === "undefined") {

									eSignResponseTV.setText("Soming went wrong...Check with Administrator");
									console.log("Soming went wrong...Check with Administrator");
								} else {

									if (response === "loginSuccess") {
										eSignResponseTV.setText("Esign Respose1: " + response);

										var createJSONData = {};
										var data = {};

										if (commonActionName == "CheckedBy") {
											data.CheckedBy = eSignData.UserId;
											createJSONData.Action = commonActionName;
										} else {
											data.CheckedBy = eSignData.UserId;
											createJSONData.Action = commonActionName;
										}

										createJSONData.JSONEntityData = data;
										createJSONData.KeyData = {
											SetName : setNameCommon,
											BatchNumber : batchNumberValue,
											ProcessStep : SHOPFLOOR_OPERATION_NAME
										};
										createJSONData.schemaName = schemaPackName;
										createJSONData.cdsName = cdsName;
										$.ajax({
											type : "POST",
											url : "/"+schemaPackName+"/xsds/shopfloor/AddOrUpdatePDSTime.xsjs",

											contentType : "application/json",
											data : JSON.stringify(createJSONData),
											dataType : "json",

											beforeSend : function(data) {
												sap.ui.core.BusyIndicator.show(0);
											},
											complete : function(data) {
												sap.ui.core.BusyIndicator.hide();
											},
											success : function(response) {
												console.log("Result==>", response);

												serverTV.setText(response);

											}
										});

										eSigDialog.close();

									} else {
										eSignResponseTV.setText("Esign Respose: " + response);
									}
								}
							},
							error : function(response) {
								console.log("Request Failed==>", response);
								eSignResponseTV.setText("Esign Respose: " + response);
							},

						});
					}

				}
			});

			layout.createRow(unitNumberTFLabel, unitNumberTF, searchHistoryButton);
			var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			serverResponseMLC.setColSpan(8);
			serverResponseMLC.addContent(serverResponse);
			layout.createRow(serverResponseMLC);
			var layoutInnerMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			layoutInnerMLC.setColSpan(7);
			layoutInnerMLC.addContent(layoutInner);
			layout.createRow(layoutInnerMLC);

			return layout;
		} catch (exception) {
			console.log(exception.message);
			sap.ui.core.BusyIndicator.hide();
		}

	}

});