sap.ui
		.jsview(
				"problem.base.shopfloor.Weighing and Dispensing",
				{
					getControllerName : function() {
						return "problem.base.shopfloor.Weighing and Dispensing";
					},
					createContent : function(oController) {
						var layoutUnit = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1070px'
								});

						var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1070px',
									columns : 4,
									widths : [ '160px', '160px', '200px',
											'160px', '160px', '160px' ]
								});						
						
						var weighingId = null;
						arraybatch = [];
						var batchQuantity = null;
						var weighedQtyFlag = false;
						var batchNoLabel = null;
						var batchNoText = null;
						var bomNameLabel = null;
						var bomNameCombo = null;
						var partNameLabel = null;
						var partNameCombo = null;
						var partBatchLabel = null;
						var partBatchCombo = null;
						var equipmentNameLabel = null;
						var equipmentNameCombo = null;
						var operatorNameLabel = null;
						var operatorNameText = null;
						
						var grossQtyLabel = null;
						var grossQtyText = null;
						var tareQtyLabel = null;
						var tareQtyText = null;
						
						var plannedQtyLabel = null;
						var plannedQtyText = null;
						var batchQtyLabel = null;
						var batchQtyText = null;
						var uomLabel = null;
						var weighedQtyLabel = null;
						var weighedQtyText = null;
						var ingredientLabel = null;
						var ingredientText = null;
						var sampleLabel = null;
						var partNumberGlobal = null;
						var bomGlobal = null;
						var lotQuantity = 0;
						
					
						var operationNameflag =false;
						var weighedQtyFlag =false;
						var batchQtyFlag =false;
						var plannedQtyFlag =false;
						var Ingredientflag =false;
						var grossQtyFlag=false;
						var tareQtyFlag=false;
						
						weighingCols = {
							"cols" : [ {
								"ColumnName" : "BatchNo",
								"BindingAttribute" : "BatchNo",
								"width" : "130px"
							}, {
								"ColumnName" : "BomName",
								"BindingAttribute" : "BomKey/BomName",
								"width" : "140px"

							}, {
								"ColumnName" : "PartName",
								"BindingAttribute" : "PartKey/PartName",
								"width" : "140px"
							},

							{
								"ColumnName" : "IngredientName",
								"BindingAttribute" : "IngredientName",
								"width" : "140px"
							}, {
								"ColumnName" : "RecommendedWeight",
								"BindingAttribute" : "RecommendedWeight",
								"width" : "50px"
							}
							, {
								"ColumnName" : "GrossWeight",
								"BindingAttribute" : "GrossWeight",
								"width" : "50px"
							},
							{
								"ColumnName" : "TareWeight",
								"BindingAttribute" : "TareWeight",
								"width" : "50px"
							},
							{
								"ColumnName" : "ActualWeight",
								"BindingAttribute" : "ActualWeight",
								"width" : "50px"
							}, {
								"ColumnName" : "EquipmentName",
								"BindingAttribute" : "EquipmentName",
								"width" : "130px"
							}, {
								"ColumnName" : "Status",
								"BindingAttribute" : "Status",
								"width" : "130px"
							}, {
								"ColumnName" : "OperatorName",
								"BindingAttribute" : "ContextId/EmployeeName",
								"width" : "70px"
							}, ]
						};
						WEIGHING_PROJECTION = {
							WeighingId : true,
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
							TareWeight:true,
							GrossWeight:true,
							RecommendedWeight : true,
							IngredientName : true
						};
						batchNoLabel = new sap.ui.commons.Label({
							text : "BatchNo:"
						});
						/*
						 * batchNoText = new sap.ui.commons.SearchField({
						 * enableListSuggest : false, enableClear : true,
						 * startSuggestion : 0, search : function(oEvent) { var
						 * filterValue = oEvent.getParameter("query"); if
						 * (filterValue != "") { onChangeBatchNo(); } } });
						 */
						batchNoText = new sap.ui.commons.DropdownBox({
							tooltip : "Batch No",
							editable : true/*,change : function() {
								batchNoflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Batch No",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
									|| this.getValue() == null) {
								mbox("ERROR", "Batch No",
										ValidationMessages.ATA_0016_EMPTY);
								
							    }
								else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
									batchNoflag = true;
								}

							}*/
						});

						sampleLabel = new sap.ui.commons.Label({
							text : ""
						});

						bomNameLabel = new sap.ui.commons.Label({
							text : "BomName:"
						});
						bomNameCombo = new sap.ui.commons.DropdownBox({
							tooltip : "Bom Name",
							editable : true/*,change : function() {
								bomNameflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Bom Name",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
									|| this.getValue() == null) {
								mbox("ERROR", "Bom Name",
										ValidationMessages.ATA_0016_EMPTY);
								
							    }
								else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
								        bomNameflag = true;
								}

							}
*/						});

						partNameLabel = new sap.ui.commons.Label({
							text : "PartName:"
						});
						partNameCombo = new sap.ui.commons.DropdownBox({
							tooltip : "Part Name",
							enabled : false/*,change : function() {
								partNameflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Part Name",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
									|| this.getValue() == null) {
								mbox("ERROR", "Part Name",
										ValidationMessages.ATA_0016_EMPTY);
								
							    }
								else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
								        partNameflag = true;
								}
								}*/
						});

						partBatchLabel = new sap.ui.commons.Label({
							text : "Part Batch No:"
						});
						partBatchCombo = new sap.ui.commons.DropdownBox({
							tooltip : "Part Batch No",
							editable : true/*,change : function() {
								partBatchflag = true;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Part Batch No",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
												|| this.getValue() == null) {
												mbox("ERROR", "Part Batch No",
														ValidationMessages.ATA_0016_EMPTY);
												
											    }
								else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
									partBatchflag = true;
								}
								}*/
						});

						equipmentNameLabel = new sap.ui.commons.Label({
							text : "EquipmentName:"
						});
						equipmentNameCombo = new sap.ui.commons.DropdownBox({
							tooltip : "EquipmentName",
							editable : true/*,change : function() {
								equipmentNameflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Equipment Name",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
												|| this.getValue() == null) {
												mbox("ERROR", "Equipment Name",
														ValidationMessages.ATA_0016_EMPTY);
												
											    }
								else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
									equipmentNameflag = true;
								}
								}*/
						});

						operatorNameLabel = new sap.ui.commons.Label({
							text : "OperatorName:"
						});
						operatorNameText = new sap.ui.commons.TextField({
							tooltip : "OperatorName",
							editable : false,/*,change : function() {
								operationNameflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Operation Name",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
									|| this.getValue() == null) {
									mbox("ERROR", "Operation Name",
											ValidationMessages.ATA_0016_EMPTY);
									
								    }else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
									operationNameflag = true;
								}
								}*/
						});
						grossQtyLabel = new sap.ui.commons.Label({
							text : "GrossQty:"
						});
						grossQtyText = new sap.ui.commons.TextField({
							tooltip : "GrossQty",change:function()
							{
								tareQtyText.setValue('');
								var currentValue = this.getValue();
								if (!currentValue
										.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
									grossQtyFlag = false;
									this
											.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR", "Tare Qty",
											ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
								}else if (this.getValue() == ''
									|| this.getValue() == null) {
									mbox("ERROR", "Tare Qty",
											ValidationMessages.ATA_0016_EMPTY);
									grossQtyFlag = false;
									
								    } else 
								    {
								    	this.setValueState(sap.ui.core.ValueState.Success);
								    	grossQtyFlag = true;
								    	
								    	
								}
								
							}
						});
						tareQtyLabel = new sap.ui.commons.Label({
							text : "TareQty:"
						});
						tareQtyText = new sap.ui.commons.TextField({
							tooltip : "TareQty",change:function()
							{
								var currentValue = this.getValue();
								if (!currentValue
										.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
									tareQtyFlag = false;
									this
											.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR", "Tare Qty",
											ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
								}else if (this.getValue() == ''
									|| this.getValue() == null) {
									mbox("ERROR", "Tare Qty",
											ValidationMessages.ATA_0016_EMPTY);
									tareQtyFlag = false;
								    }
								else if(parseFloat(grossQtyText.getValue())<this.getValue())
									{
									mbox("ERROR", "Tare Qty","Tare Qty Should be less than Gross Quantity");
									this
									.setValueState(sap.ui.core.ValueState.Error);
									tareQtyFlag = false;
									}
							   else 
								    {
									
								    	
								    	if(grossQtyText.getValue()!=null&&grossQtyText.getValue()!='')
										{
								    		var netQuantity = parseFloat(grossQtyText.getValue())-parseFloat(this.getValue());
								    		weighedQtyText.setValue(netQuantity);
								    		this.setValueState(sap.ui.core.ValueState.Success);
								    		tareQtyFlag = true;
										}
								    	else{
										
								    		
								    		tareQtyFlag = false;
											this.setValueState(sap.ui.core.ValueState.Error);
											mbox("ERROR", "Gross Qty",
													"Please Enter the Gross Quantity");
								    	}
								    	
								}
								
							}
						});
						
						
						plannedQtyLabel = new sap.ui.commons.Label({
							text : "PlannedQty:"
						});
						plannedQtyText = new sap.ui.commons.TextField({
							tooltip : "PlannedQty",
							editable : false/*,
							change : function()
							{
								var currentValue = this.getValue();
								if (!currentValue
										.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
									plannedQtyFlag = false;
									this
											.setValueState(sap.ui.core.ValueState.Error);
									mbox("ERROR", "Planned Qty",
											ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
								}else if (this.getValue() == ''
									|| this.getValue() == null) {
									mbox("ERROR", "Planned Qty",
											ValidationMessages.ATA_0016_EMPTY);
									
								    } else {
									this.setValueState(sap.ui.core.ValueState.Success);
									plannedQtyFlag = true;
								}

							}*/
						});

						batchQtyLabel = new sap.ui.commons.Label({
							text : "BatchQty:"
						});
						batchQtyText = new sap.ui.commons.TextField({
							tooltip : "Batch Qty",
							editable : false/*,
							change : function() {var currentValue = this.getValue();
							if (!currentValue
									.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
								batchQtyFlag = false;
								this
										.setValueState(sap.ui.core.ValueState.Error);
								mbox("ERROR", "Planned Qty",
										ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
							}else if (this.getValue() == ''
								|| this.getValue() == null) {
								mbox("ERROR", "Planned Qty",
										ValidationMessages.ATA_0016_EMPTY);
								
							    } else {
								this.setValueState(sap.ui.core.ValueState.Success);
								batchQtyFlag = true;
							}


							}*/
						});

						uomLabel = new sap.ui.commons.Label({
							text : ""
						});
						weighedQtyLabel = new sap.ui.commons.Label({
							text : "NetQty:"
						});
						weighedQtyText = new sap.ui.commons.TextField(
								{
									tooltip : "NetQty",editable : false,
									change : function() {
										
						    			 /*  jQuery(function () {
						    				   
						    				   jQuery('.form_datetime').click();
						    				   jQuery('.form_datetime').datetimepicker({
						    				        //language:  'fr',
						    				        weekStart: 1,
						    				        todayBtn:  1,
						    						autoclose: 1,
						    						todayHighlight: 1,
						    						startView: 2,
						    						forceParse: 0,
						    				        showMeridian: 1
						    				    });
						    				  //var a=  jQuery('#datetimepicker4').datetimepicker();
						    				  console.log("Inside");
						    	            });*/
						    		
										
										var currentValue = this.getValue();
									if (!currentValue
											.match(ValidationRegex.ATA_208_INTEGER_FLOAT)) {
										weighedQtyFlag = false;
										this
												.setValueState(sap.ui.core.ValueState.Error);
										mbox("ERROR", "Net Qty",
												ValidationMessages.ATA_0090_FLOAT_OR_INTEGER);
									}else if (this.getValue() == ''
										|| this.getValue() == null) {
										mbox("ERROR", "Net Qty",
												ValidationMessages.ATA_0016_EMPTY);
										
									    } else {
										this.setValueState(sap.ui.core.ValueState.Success);
										weighedQtyFlag = true;
									}

									}
								});
						ingredientLabel = new sap.ui.commons.Label({
							text : "Ingredient:"
						});
						ingredientText = new sap.ui.commons.TextField({
							tooltip : "Ingredient",change : function() {
								Ingredientflag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (!currentValue
										.match(ValidationRegex.ATA_201_ALPHA_NUMERIC))
									mbox(
											"ERROR",
											"Ingredient",
											ValidationMessages.ATA_008_ALPHA_NUMERIC);
								else if (this.getValue() == ''
									|| this.getValue() == null) {
									mbox("ERROR", "Ingredient",
											ValidationMessages.ATA_0016_EMPTY);
									
								    }else {
									this
											.setValueState(sap.ui.core.ValueState.Success);
									Ingredientflag = true;
								}
								}
						});

						var createweighing = new sap.ui.commons.Button({
							text : "Create Weighing&Dispensing",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : createweighingandDispensing
						});
						var addWeighing = new sap.ui.commons.Button({
							text : "Issue Material",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : addweight
						});
						var printBatch = new sap.ui.commons.Button({
							text : "Print Batch",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : batchPrint
						});
						var approve = new sap.ui.commons.Button({
							text : "Dispense",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : addApproval
						});
						var weighingTable = new sap.ui.table.DataTable({
							title : "Weighing Table",
							visibleRowCount : 12,
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true
						});
						var ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
						});
						operatorNameText.setValue(CONTEXT_OBJECT.EmployeeName);
						onInitLoad();
						onitDataLoad();
						onitBatchLoad();
						addWeighing.setEnabled(false);

						function onitBatchLoad() {
							createweighing.setEnabled(false);
							var operationName = CONTEXT_OBJECT.OperationName;
							var onChangeLoad = {};
							onChangeLoad.EntityName = "RuntimeUnitStatus";
							onChangeLoad.Match = {
								Status : "UNIT_QUEUED"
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
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											// createweighing.setEnabled(false);
											// console.log("sample",equip);
											
											batchNoText
											.removeAllItems();
											var count =0;
									for (var i = 0; i < data.length; i++){
										batchNoText
												.addItem(new sap.ui.core.ListItem(
														{
															text : data[i].UnitKey.UnitNumber
																	
														}));
										///count=i+1;
									}
											//console.log("Count"+count+"Batch nO"+data.length);
											/*var batchTemplate = new sap.ui.core.ListItem(
													{
														text : "{batchFromPath>UnitKey/UnitNumber}"
													});

											var batchModel = new sap.ui.model.json.JSONModel();
											batchModel.setData({
												batchPathRows : data
											});
											sap.ui.getCore()
													.setModel(batchModel,
															"batchFromPath");
											batchNoText
													.bindItems(
															"batchFromPath>/batchPathRows",
															batchTemplate);*/

											if (data != null
													&& data.length > 0) {
												try {
													batchNoText
															.setValue(data[0].UnitKey.UnitNumber);
													batchNoText.fireChange();
												} catch (e) {
													console.log("from", e);
												}

											}

										}
									});
						}
						function onitDataLoad() {
							if (batchNoText.getValue() != undefined) {
								var weighingModel = new sap.ui.model.json.JSONModel();
								var equiLoad = {};
								equiLoad.EntityName = "Weighing";
								equiLoad.Projection = WEIGHING_PROJECTION;
								equiLoad.Condition = [ {
									ColumnName : "BatchNo",
									Value : batchNoText.getValue()
								} ];

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(equiLoad),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(equip) {
												weighingModel.setData({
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
														.bindRows("/rowvalue");

											}
										});
							}
						}

						function onInitLoad() {
							var equiLoad = {};
							equiLoad.EntityName = "Equipment";
							equiLoad.Projection = {
								EquipmentName : true
							};
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(equiLoad),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(equip) {
											console.log("sample", equip);
											var equipmentTemplate = new sap.ui.core.ListItem(
													{
														text : "{equipmentFromPath>EquipmentName}"
													});

											var equipmentModel = new sap.ui.model.json.JSONModel();
											equipmentModel.setData({
												equipmentPathRows : equip
											});
											sap.ui.getCore().setModel(
													equipmentModel,
													"equipmentFromPath");
											equipmentNameCombo
													.bindItems(
															"equipmentFromPath>/equipmentPathRows",
															equipmentTemplate);

										}
									});
						}
						createweighing.setEnabled(true);
						function createweighingandDispensing() {
							addWeighing.setEnabled(true);
							createweighing.setEnabled(false);
							if (batchNoText.getValue() != null
									&& batchNoText.getValue() != '') {

								var weighingData = {};
								var createJSONData = {};
								weighingData.ContextId = CONTEXT_OBJECT.ContextId;
								weighingData.batchNo = batchNoText.getValue();
								weighingData.bomName = bomNameCombo.getValue();
								weighingData.contentValue = "NEW";
								weighingData.LotQuantity = lotQuantity;

								createJSONData.JSONEntityData = weighingData;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/CreateWeighing.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
												createweighing
														.setEnabled(false);
												ServerResponse.setText(data);
												onitDataLoad();
											}
										});
							} else {
								ServerResponse
										.setText("Please Enter the Batch No");
							}
						}

						var eSignResponseTV = new sap.ui.commons.TextView();
						var weighingDialog = new sap.ui.commons.Dialog();
						weighingDialog.setKeepInWindow(true);
						weighingDialog.setWidth("500px");
						weighingDialog.setHeight("300px");
						weighingDialog.addButton(buttonClose);
						var buttonClose = new sap.ui.commons.Button({
							text : "Close",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : closeDialog
						});
						weighingDialog.setDefaultButton(buttonClose);
						var eSignUserLabel = new sap.ui.commons.Label({
							text : "User ID :",
							labelFor : "eSignUserTF"
						});
						eSignUserTF = new sap.ui.commons.TextField();
						var eSignPasswordLabel = new sap.ui.commons.Label({
							text : "Password :",
							labelFor : "eSignPasswordTF"
						});
						var eSignPasswordTF = new sap.ui.commons.PasswordField(
								{
									change : function() {
										eSignButton.focus();
									}
								});
						var eSignButton = new sap.ui.commons.Button({
							style : sap.ui.commons.ButtonStyle.Accept,
							text : "Sign In"
						});
						function closeDialog(oControlEvent) {
							oControlEvent.getSource().getParent().close();
						}

						eSignButton
								.attachPress(function() {
									var eSignData = {};
									var userid = eSignUserTF.getValue();
									var password = eSignPasswordTF.getValue();
									if (userid == '') {
										eSignResponseTV
												.setText(ValidationMessages.ATA_004_USER_ID_EMPTY);
									} else {
										if (password == '') {
											eSignResponseTV
													.setText(ValidationMessages.ATA_005_PASSWORD_EMPTY);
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
														beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																response) {
															console
																	.log(
																			"Result==>",
																			response);
															console
																	.log(
																			"Esign Respose: ",
																			response);
															eSignResponseTV
																	.setText("Esign Respose: "
																			+ response);
															if (typeof response === "undefined") {
																eSignResponseTV
																		.setText("Soming went wrong...Check with Administrator");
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
																	data.WeighingId = weighingId;
																	data.Status = "APPROVED";
																	data.contentValue = "UPDATE";
																	createJSONData.JSONEntityData = data;
																	$
																			.ajax({
																				type : "POST",
																				url : "/AtachiNGIMES/xsds/shopfloor/CreateWeighing.xsjs",

																				contentType : "application/json",
																				data : JSON
																						.stringify(createJSONData),
																				dataType : "json",

																				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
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
																	eSignResponseTV
																			.setText("Esign Respose: "
																					+ response);
																}
															}
														}

													});
										}

									}
								});

						approve.setEnabled(false);
						var unitDialogLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '490px',
									columns : 3,
									widths : [ '150px', '160px', '180px' ]
								});
						weighingDialog.addContent(unitDialogLayout);

						var batchDialogLayout = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '400px',
									columns : 3,
									widths : [ '200px', '200px', ]
								});
						var unitbuttonClose = new sap.ui.commons.Button({
							text : "Close",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : closeDialog
						});
						var batchPrintTV = new sap.ui.commons.TextView();
						var batchDialog = new sap.ui.commons.Dialog();
						batchDialog.setKeepInWindow(true);
						batchDialog.setWidth("500px");
						batchDialog.setHeight("300px");
						batchDialog.addButton(unitbuttonClose);
						batchDialog.setDefaultButton(unitbuttonClose);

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
							batchDialogLayout.createRow(eSignResponseCell
									.addContent(batchPrintTV));
							batchDialog.addContent(batchDialogLayout);
							batchDialog.open();
						}

						function addApproval() {
							addESignatureContents();
						}

						function addESignatureContents() {
							unitDialogLayout.removeAllRows();
							eSignUserTF.setValue("");
							eSignPasswordTF.setValue("");
							eSignResponseTV.setText("");
							weighingDialog
									.setTitle("Electronic Signature Required");
							unitDialogLayout.createRow(eSignUserLabel,
									eSignUserTF);
							unitDialogLayout.createRow(eSignPasswordLabel,
									eSignPasswordTF);
							unitDialogLayout
									.createRow(
											new sap.ui.commons.layout.MatrixLayoutCell(),
											eSignButton);
							var eSignResponseCell = new sap.ui.commons.layout.MatrixLayoutCell()
									.setColSpan(3);
							unitDialogLayout.createRow(eSignResponseCell
									.addContent(eSignResponseTV));
							weighingDialog.open();
						}

						function addweight() {
							if (InputField()) {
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
								
								weighingData.grossQty = grossQtyText
								.getValue();
								
								weighingData.tareQty = tareQtyText
								.getValue();
								weighingData.weighedQty = weighedQtyText
								.getValue();
								
								weighingData.ingredient = ingredientText
										.getValue();
								weighingData.receivingBatchNumber = partBatchCombo
										.getValue();
								weighingData.contentValue = "ADD";
								weighingData.WeighingId = weighingId;
								createJSONData.JSONEntityData = weighingData;

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/CreateWeighing.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
												weighingTable.clearSelection();
												ServerResponse.setText(data);
												onitDataLoad();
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
										.setText("Please Enter All the Fields");
							}
						}
						
						function InputField()
						{
						 
							
							 if(batchNoText.getValue() == ''
									|| batchNoText .getValue() == null ){
									mbox("ERROR", "Batch No",
											ValidationMessages.ATA_0016_EMPTY);
								 //mbox("ERROR", "Batch No","Please Select the Batch No");
								 return false;
							 }else if(bomNameCombo.getValue() == ''
									|| batchNoText .getValue() == null)
							 {
								 mbox("ERROR", "Bom Name",
											ValidationMessages.ATA_0016_EMPTY);
								 return false;
							 }
							 else if(partNameCombo.getValue() == ''
									|| batchNoText .getValue() == null)
							 {
								 mbox("ERROR",  "Part Name",
											ValidationMessages.ATA_0016_EMPTY);
								 return false;
							 }
							 else if(partBatchCombo.getValue() == ''
									|| partBatchCombo .getValue() == null )
							 {
								 mbox("ERROR",  "Part Batch No",ValidationMessages.ATA_0016_EMPTY);
								 return false;
							 }
							 else if (equipmentNameCombo.getValue() == ''
									|| equipmentNameCombo .getValue() == null)
							 {
									mbox("ERROR", "Equipment Name",
											ValidationMessages.ATA_0016_EMPTY);
									return false
								    }
							 else if(operatorNameText.getValue() == ''
									|| operatorNameText.getValue() == null)
							 {
								 mbox("ERROR", "Operation Name",
											ValidationMessages.ATA_0016_EMPTY);
								 return false;
							 }
							 else if(batchQtyText.getValue() == ''
									|| batchQtyText.getValue() == null)
							 {
								 mbox("ERROR", "Batch Qty",
											ValidationMessages.ATA_0016_EMPTY);
								 return false;
							 }
							 /*else if(!weighedQtyFlag)
							 {
								 mbox("ERROR", "Net Qty","Please Enter the Net Qty");
								 return false;
							 }*/
							 else if(!tareQtyFlag)
							 {
								 mbox("ERROR", "Tare Qty","Please Enter the Tare Qty");
								 return false;
							 }
							 else if(!grossQtyFlag)
							 {
								 mbox("ERROR", "Gross Qty","Please Enter the Gross Qty");
								 return false;
							 }
							/* else if(!plannedQtyFlag)
							 {
								 mbox("ERROR", "Planned Qty","Please Enter the Planned Qty");
								 return false;
							 }*/
							 else if(!Ingredientflag)
							 {
								 mbox("ERROR", "Ingredient Name","Please Enter the Ingredient Name");
								 return false;
							 } 
							 else if (parseFloat(weighedQtyText.getValue()) <= 0 && weighedQtyText.getValue()!=null && weighedQtyText.getValue()!="") {
									mbox("ERROR", "Net Qty",
											"Please Enter the Net Quantity and Greater than zero");
									return false;
								}
						    else if (parseFloat(weighedQtyText.getValue()) > parseFloat(batchQtyText
									.getValue())) {
								mbox("ERROR", "Net Qty",
										"Should Be Less than or Equal To Batch Qty");
								return false;
							}else if (parseFloat(weighedQtyText.getValue()) != parseFloat(plannedQtyText
									.getValue())) {
								mbox("ERROR", "Net Qty",
										"Should Be Equal To Planned Qty");
								return false;
							}
							else if (parseFloat(weighedQtyText.getValue()) == 0) {
								mbox("ERROR", "Net Qty",
										"Should not be Equal to Zero");
								return false;
							} 
							/*else if (weighedQtyFlag == false) {
								mbox("ERROR", "Net Qty",
										"Should be Integer or Float");
								return false;
							} */else
								return true;

						}

						batchNoText
								.attachChange(function() {
									onitDataLoad();
									createweighing.setEnabled(true);
									var weighingLoad = {};
									weighingLoad.EntityName = "Weighing";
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
												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(returnValue) {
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
											Status : "UNIT_QUEUED"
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
													beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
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
																/*bomNameCombo
																		.fireChange(bomNameCombo
																				.getValue());*/
															} catch (e) {
																console.log(
																		"from",
																		e);
															}

														}

													}
												});
									} else {
										ServerResponse
												.setText("No BatchNo Found");
									}
								});

						bomNameCombo.attachChange(function() 
								{									
									var bomName = this.getValue();
									console.log("BomName"+bomName);
									var splitbomName = bomName.split("__");
									var onChangeLoad = {};
									onChangeLoad.EntityName = "BomItem";
									onChangeLoad.Condition = [ {
										ColumnName : "BomKey.BomName",
										Value : splitbomName[0]
									}, {
										ColumnName : "BomKey.BomRevision",
										Value : splitbomName[1]
									}, ];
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
												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(returnValue) {

													/*
													 * var bomItemTemplate = new
													 * sap.ui.core.ListItem({text :
													 * "{bomItemFromPath>BomItemName}"});
													 * var bomItemModel = new
													 * sap.ui.model.json.JSONModel();
													 * bomItemModel.setData({bomItemPathRows :
													 * returnValue});
													 * sap.ui.getCore().setModel(bomItemModel,"bomItemFromPath");
													 * partNameCombo.bindItems("bomItemFromPath>/bomItemPathRows",bomItemTemplate);
													 */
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
															// if(bomNameCombo.getValue()!=null
															// &&
															// bomNameCombo.getValue()!='')
															partNameCombo
																	.fireChange(partNameCombo
																			.getValue());
														} catch (e) {
															console.log("from",
																	e);
														}
													}
													// plannedQtyText.bindProperty("text","bomItemModel>/PlannedQty");
												},
												error : function(response) {
													console
															.log(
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

												}
											});
								});

						partBatchCombo
								.attachChange(function() {
									var batchNumberValue = partBatchCombo
											.getValue();
									for (var index = 0; index < batchQuantity.length; index++) {
										if (batchQuantity[index].BatchNumber == batchNumberValue) {
											batchQtyText
													.setValue(batchQuantity[index].ApprovedQuantity);
											break;
										}
									}
								});

						partNameCombo
								.attachChange(function() {
									var partName = partNameCombo.getValue();
									// console.log("ddfas",partName);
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
									// onChangeLoad.Match = {PartKey
									// :{PartName:partSplit[0]},PartKey
									// :{PartRevision:partSplit[1]}};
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
												beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(returnValue) {
													// console.log("sample",equip);
													if (returnValue[0].PartKey.UOM != null
															&& returnValue[0].PartKey.UOM != '') {
														plannedQtyText
																.setValue((returnValue[0].PlannedQty / 100)
																		* lotQuantity);
														uomLabel
																.setText(returnValue[0].PartKey.UOM);
													} else {
														plannedQtyText
																.setValue((returnValue[0].PlannedQty / 100)
																		* lotQuantity);
														uomLabel.setText("");
													}
													// partBatchCombo.removeAllItems();

													var onChangePartLoad = {};
													onChangePartLoad.EntityName = "MaterialMaster";
													onChangePartLoad.Condition = [
															{
																ColumnName : "PartNumber",
																Value : partSplit[0]
															},
															{
																ColumnName : "PartRevision",
																Value : partSplit[1]
															},
															{
																ColumnName : "QCStatus",
																Value : "AUTHORIZED"
															} ];
													onChangePartLoad.Projection = {
														BatchNumber : true,
														ReceivedQuantity : true,
														ApprovedQuantity:true
													};
													$
															.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
																contentType : "application/json",
																data : JSON
																		.stringify(onChangePartLoad),
																dataType : "json",
																beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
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
																				.setValue(returnAdd[0].ApprovedQuantity);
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
																		ServerResponse
																				.setText(JSON
																						.stringify(response.responseText));
																	else
																		ServerResponse
																				.setText("Invalid Service Name");
																}
															});
												},
												error : function(response) {
													console
															.log(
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

												}
											});
								});

						weighingTable
								.attachRowSelect(function(event) {
									var selectedRowIndex = event
											.getParameter("rowContext");
									var data = weighingTable.getModel();
									var status = data.getProperty("Status",
											selectedRowIndex);
									if (status == "OPEN") {
										addWeighing.setEnabled(true);
										bomNameCombo.removeAllItems();
										partNameCombo.removeAllItems();
										approve.setEnabled(true);

										arraybatch = [];
										weighingId = data.getProperty(
												"WeighingId", selectedRowIndex);
										arraybatch[arraybatch.length] = weighingId;
										var batchNo = data.getProperty(
												"BatchNo", selectedRowIndex);
										arraybatch[arraybatch.length] = batchNo;
										/*batchNoText.setValue(batchNo);
										batchNoText.fireChange(batchNoText
												.getValue());*/

										var bomName = data.getProperty(
												"BomKey/BomName",
												selectedRowIndex);
										var bomRevision = data.getProperty(
												"BomKey/BomRevision",
												selectedRowIndex);

										arraybatch[arraybatch.length] = bomName;
										bomGlobal = bomName + "__"
												+ bomRevision;
										
										/*
										 * bomNameCombo.addItem(new
										 * sap.ui.core.ListItem( { text :
										 * bomName+"__"+bomRevision }));
										 */

										 console.log("Sampleeeeeeeeee"+bomGlobal);
										 bomNameCombo
											.addItem(new sap.ui.core.ListItem(
													{
														text : bomGlobal
													}));
										// bomNameCombo.setValue(bomGlobal);
										 bomNameCombo.fireChange(bomNameCombo.getValue());
										
										var partNumber = data.getProperty(
												"PartKey/PartName",
												selectedRowIndex);
										var partRevision = data.getProperty(
												"PartKey/PartRevision",
												selectedRowIndex);
										// partNameCombo.setValue(partNumber+"__"+partRevision);
										partNumberGlobal = partNumber + "__"
												+ partRevision;
										arraybatch[arraybatch.length] = partNumber;
										arraybatch[arraybatch.length] = data
												.getProperty("IngredientName",
														selectedRowIndex);
										arraybatch[arraybatch.length] = data
												.getProperty(
														"RecommendedWeight",
														selectedRowIndex);
										arraybatch[arraybatch.length] = data
												.getProperty("EquipmentName",
														selectedRowIndex);
										arraybatch[arraybatch.length] = data
												.getProperty(
														"ContextId/EmployeeName",
														selectedRowIndex);
										// console.log("arraybatch",arraybatch);
									} else {
										addWeighing.setEnabled(false);
										approve.setEnabled(false);
										weighingId = null;
										partNumberGlobal = null;
										bomGlobal = null;
									}

								});

						var selectedListBoxMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						selectedListBoxMLC.setRowSpan(5);
						layoutUnit1.createRow(batchNoLabel, batchNoText,
								createweighing);
						layoutUnit1.createRow(bomNameLabel, bomNameCombo,
								partNameLabel, partNameCombo);
						layoutUnit1.createRow(partBatchLabel, partBatchCombo,
								plannedQtyLabel, plannedQtyText);
					
						layoutUnit1.createRow(batchQtyLabel, batchQtyText,grossQtyLabel, grossQtyText);
						layoutUnit1.createRow(tareQtyLabel, tareQtyText,weighedQtyLabel, weighedQtyText, uomLabel);
						layoutUnit1.createRow(equipmentNameLabel,
								equipmentNameCombo, operatorNameLabel,
								operatorNameText);
						layoutUnit1.createRow(ingredientLabel, ingredientText);
						layoutUnit1.createRow(sampleLabel, addWeighing,
								printBatch);

						var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(6);
						serverResponseMLC.addContent(ServerResponse);
						layoutUnit1.createRow(serverResponseMLC);

						var selectedListBoxMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
						selectedListBoxMLC1.setColSpan(6);
						selectedListBoxMLC1.addContent(weighingTable);
						layoutUnit1.createRow(selectedListBoxMLC1);
						selectedListBoxMLC.addContent(layoutUnit1);

						layoutUnit.createRow(selectedListBoxMLC);

						return layoutUnit;
					}
				});