var selectedRowIndex = -1;
var unitBMRModel = new sap.ui.model.json.JSONModel();






sap.ui
		.controller(
				"com.atachi.base.shopfloor.ProcessBMR",
				{

					intializeActions : function() {

						var unitNumberSF = sap.ui.getCore()
								.byId("unitNumberSF");

						var unitTable = sap.ui.getCore().byId("UnitDetailsBMR");
						unitTable.unbindRows();
						console.log("Before loading=" + new Date());

						refreshUnitTable();

						unitNumberSF
								.attachSearch(function(oEvent) {

									var filterValue = oEvent
											.getParameter("query");
									if (filterValue != "") {
										unitTable.unbindRows();
										refreshUnitTableWithFilter(filterValue);
										
									} else {
										unitTable.unbindRows();
										refreshUnitTable();
									}

								});

						/*unitNumberSF
								.attachSuggest(function(oEvent) {
									unitTable.unbindRows();

									var filterValue = oEvent
											.getParameter("value");
									if (filterValue != "") {

										refreshUnitTableWithFilter(filterValue);
									} else {
										unitTable.unbindRows();
										refreshUnitTable();
									}
								});*/
						unitTable
								.attachRowSelect(function(event) {
									selectedRowIndex = event
											.getParameter("rowContext");

									
									/*
									 * var commentUnitid =
									 * sap.ui.getCore().byId("commentUnitId");
									 * commentUnitid.getEnabled(true);
									 */
									

								});
						unitTable.clearSelection();
					},
					startUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitBMRModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_QUEUED") {
							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
							aUrl1 = addURLParams(aUrl1, 'Unit_Start_Allowed_Before_Part_Issue', Unit_Start_Allowed_Before_Part_Issue);
							aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'ESignature',
									eSignUserTF.getValue());
							// Transaction related parameters

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitBMRModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'orderNumber',
									unitBMRModel
									.getProperty("OrderNumber",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'schemaName',
									schemaPackName);
							aUrl1 = addURLParams(aUrl1, 'cdsName',
									cdsName);
							$
									.ajax({
										url : aUrl1,
										method : 'POST',

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

											if (myTxt == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult.setText(myTxt);
												refreshUnitTable();

											}
										},
										error : function(jqXHR, textStatus,
												errorThrown) {
											if (jqXHR.responseText == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult
														.setText(jqXHR.responseText);
											}
										}
									});

						} else {
							oResult.setText("This unit in " + status
									+ " status, So this action not allowed");
						}

					},
					completeUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitBMRModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'completionReason',
									reasonCodeCompleteDB.getValue());

							aUrl1 = addURLParams(aUrl1, 'defectReason',
									defectCodeDropBox.getValue());

							aUrl1 = addURLParams(aUrl1, 'ESignature',
									eSignUserTF.getValue());
							aUrl1 = addURLParams(aUrl1, 'contextId',
									CONTEXT_OBJECT.ContextId);

							// Transaction related parameters

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitBMRModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'schemaName',
									schemaPackName);
							aUrl1 = addURLParams(aUrl1, 'cdsName',
									cdsName);
							console.log("Request Url=" + aUrl1);

							$
									.ajax({
										url : aUrl1,
										method : 'GET',

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

											if (myTxt == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult.setText(myTxt);
												refreshUnitTable();

											}
										},
										error : function(jqXHR, textStatus,
												errorThrown) {
											if (jqXHR.responseText == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult
														.setText(jqXHR.responseText);

											}
										}
									});

						} else {
							oResult.setText("This unit in " + status
									+ " status, So this action not allowed");
						}

					},
					holdUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitBMRModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'holdReleaseReason',
									reasonCodeDropBox.getValue());
							aUrl1 = addURLParams(aUrl1, 'qty',
									unitBMRModel.getProperty("QtyStarted",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'ESignature',
									eSignUserTF.getValue());
							aUrl1 = addURLParams(aUrl1, 'contextId',
									CONTEXT_OBJECT.ContextId);
							// Transaction related parameters

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitBMRModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'schemaName',
									schemaPackName);
							aUrl1 = addURLParams(aUrl1, 'cdsName',
									cdsName);
							console.log("Request Url=" + aUrl1);

							$
									.ajax({
										url : aUrl1,
										method : 'GET',

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

											if (myTxt == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult.setText(myTxt);
												refreshUnitTable();

											}
										},
										error : function(jqXHR, textStatus,
												errorThrown) {
											if (jqXHR.responseText == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult
														.setText(jqXHR.responseText);

											}
										}
									});

						} else {
							oResult.setText("This unit in " + status
									+ " status, So this action not allowed");
						}
					}/*,
					unitComments : function() {
						var oResult = sap.ui.getCore()
								.byId("commentResponseId");
						var newcomments = sap.ui.getCore().byId("newcommentId");
						var newcommentssave = newcomments.getValue();
						var existComment = sap.ui.getCore().byId(
								"existingcommentId");
						var contextId = CONTEXT_OBJECT.contextId;
						var oTable = sap.ui.getCore().byId("UnitDetailsBMR");
						var data = oTable.getModel();
						var index = oTable.getContextByIndex(oTable
								.getSelectedIndex());
						var unitNumber = data.getProperty("UnitNumber", index);
						var unitKey = 0;
						var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';
						$
								.get(
										capaService
												+ "/getUnitKeyByUnitNumber(unitNumber='"
												+ unitNumber + "')",
										function(data) {
											unitKey = data[0].UnitKey;
											if (newcommentssave.trim() != null
													&& newcommentssave.trim() != "") {
												aUrl1 = addURLParams(aUrl1,
														'cmd', 'comments');
												aUrl1 = addURLParams(aUrl1,
														'unitKey', unitKey);
												aUrl1 = addURLParams(aUrl1,
														'comments',
														newcommentssave);
												aUrl1 = addURLParams(aUrl1,
														'contextId', contextId);
												aUrl1 = addURLParams(aUrl1,
														'CollectedAt',
														"UNIT PROCESSING");
												$
														.ajax({
															url : aUrl1,
															method : 'GET',
															beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																	myTxt) {
																if (myTxt == undefined) {
																	oResult
																			.setText('undefined value from server');
																} else {
																	console
																			.log(myTxt);
																	var enteredcomment = existComment
																			.getValue();
																	var append = sessionUserId
																			.toString()
																			+ ":  "
																			+ newcommentssave
																			+ "    [creationtime:"
																			+ myTxt
																			+ "]"
																			+ "\n";
																	existComment
																			.setValue(append
																					+ "\n"
																					+ enteredcomment);
																	oResult
																			.setText("New Comments Sucessfully Saved");
																	newcomments
																			.setValue("");
																}
															},
															error : function(
																	jqXHR,
																	textStatus,
																	errorThrown) {
																if (jqXHR.responseText == undefined) {
																	oResult
																			.setText('undefined value from server');
																} else {
																	oResult
																			.setText(jqXHR.responseText);
																}
															}
														});
											} else {
												oResult
														.setText("Please Enter the Comments");
											}
										});

					}*/,
					releaseUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitBMRModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_ON_HOLD") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'holdReleaseReason',
									reasonCodeDropBox.getValue());
							aUrl1 = addURLParams(aUrl1, 'ESignature',
									eSignUserTF.getValue());
							aUrl1 = addURLParams(aUrl1, 'contextId',
									CONTEXT_OBJECT.ContextId);
							// Transaction related parameters

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitBMRModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'schemaName',
									schemaPackName);
							aUrl1 = addURLParams(aUrl1, 'cdsName',
									cdsName);
							console.log("Request Url=" + aUrl1);

							$
									.ajax({
										url : aUrl1,
										method : 'GET',

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

											if (myTxt == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult.setText(myTxt);
												refreshUnitTable();

											}
										},
										error : function(jqXHR, textStatus,
												errorThrown) {
											if (jqXHR.responseText == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult
														.setText(jqXHR.responseText);

											}
										}
									});

						} else {
							oResult.setText("This unit in " + status
									+ " status, So this action not allowed");
						}
					},

					scrapUnit : function() {
						var oResult = sap.ui.getCore().byId("serverResponseTV");
						var status = unitBMRModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							/*
							 * var data = {}; var reasonCodesName =
							 * reasonCodeDropBox.getValue();
							 * 
							 * console.log("Unit object=", unitBMRModel); var
							 * unitKey = unitBMRModel.getProperty("UnitKey",
							 * selectedRowIndex); if (unitKey != null && unitKey !=
							 * "") { data.unitKeyParam = unitKey;
							 * data.dateTimeParam = new Date().toDateString();
							 * data.reasonCodesParam = reasonCodesName;
							 * data.quantityParam = unitBMRModel.getProperty(
							 * "QtyCreated", selectedRowIndex); data.logType =
							 * "Scrap"; data.contextIdParam =
							 * CONTEXT_OBJECT.contextId; data.sessionUserParam =
							 * sessionUserId;
							 * 
							 * console.log("Unit Scrap data", data); capaModel
							 * .create( "/saveUnitScrapLog", data, null, //
							 * Dispay the response for the // action function(d,
							 * response) { if (typeof d === "undefined") {
							 * 
							 * oResult .setText("Server response
							 * undefined.Please check with Admin"); console
							 * .log( "Inside undefined loop and error=",
							 * response); } else { // alert('Server Response:' // +
							 * d); oResult.setText(d);
							 * 
							 * var reasonCodesModel = new
							 * sap.ui.model.json.JSONModel(); $.get(capaService +
							 * "/ReasonCodesDistinctView", function(data) {
							 * 
							 * reasonCodesModel.setData({reasonCodesRows :
							 * data});
							 * sap.ui.getCore().setModel(reasonCodesModel,"reasonCodesModel"); },
							 * "json"); } }, function(response) { oResult
							 * .setText(errerMessage(response)); }); } else {
							 * oResult.setText("Please correct the input
							 * fields."); }
							 */

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitBMRModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'scrapReason',
									reasonCodeDropBox.getValue());
							aUrl1 = addURLParams(aUrl1, 'ESignature',
									eSignUserTF.getValue());
							aUrl1 = addURLParams(aUrl1, 'contextId',
									CONTEXT_OBJECT.ContextId);
							// Transaction related parameters

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitBMRModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'schemaName',
									schemaPackName);
							aUrl1 = addURLParams(aUrl1, 'cdsName',
									cdsName);
							console.log("Request Url=" + aUrl1);

							$
									.ajax({
										url : aUrl1,
										method : 'GET',

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {

											if (myTxt == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult.setText(myTxt);
												refreshUnitTable();

											}
										},
										error : function(jqXHR, textStatus,
												errorThrown) {
											if (jqXHR.responseText == undefined) {
												oResult
														.setText('undefined value from server');
											} else {

												oResult
														.setText(jqXHR.responseText);

											}
										}
									});

						} else {
							oResult.setText("This unit in " + status
									+ " status, So this action not allowed");
						}

					},

				});

function refreshUnitTable() {

	var unitTable = sap.ui.getCore().byId("UnitDetailsBMR");
	

	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	
	 viewData.TimeZone    = [{ColumnName :"PlannedCompletionDate"}];
	 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
	
	viewData.Condition = [ {
		ColumnName : "Status",
		Value : [ "UNIT_QUEUED",
				"UNIT_STARTED",
				"UNIT_ON_HOLD" ],
		ConType : "or"
	} ,{
		ColumnName : "SelfProcessingAllowed",
		Value : "TRUE",ConType : "and"
	}];
	viewData.Match = {
			CurrentOperationName:SHOPFLOOR_OPERATION_NAME
	};
	viewData.OrderBy = [ {ColumnName :
	"CreationTime",Desc:false}];
	viewData.Projection =UNIT_STATUS_PROJECTION;
	viewData.schemaName = schemaPackName;
	viewData.cdsName = cdsName;
	$.ajax({
		type : "POST",
		url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
			
			unitBMRModel.setData({
				unitRows : data
			});

			unitTable.setModel(unitBMRModel);
			unitTable.bindRows("/unitRows");
			/*jQuery(function(){ 
		            // Attach Scroll Handler  
				    unitTable._oVSb.attachScroll(function() {  
		            	ChangingColors(unitTable);  
		            });  
		            ChangingColors(unitTable); // Color Rows initially  
		        });*/ 
			//ChangingColors(unitTable);
			
			console.log("Unit Table Refreshed");
			unitTable.clearSelection();
		},
		error : function(response) {
			console.log("Request Failed==>", response);

		},

	});
}
function ChangingColors(unitTable)
{
	jQuery(function(){
		jQuery.each(unitTable.getRows(), function(index, row ) {
			var ctx=unitTable.getContextByIndex(index);
            var unitNumber = ctx.getProperty("UnitKey/UnitNumber");  
            	       if(unitNumber!=null)
	    	{
	    	    console.log(unitNumber.split("_").length);
				if(unitNumber.split("_").length>1)
				{
					row.$().css("background-color","MistyRose");
					//
					//row.$().addClass('blue'); 
				}
				else
					{						
					row.$().css("background-color","none");
					}
			  
		    }
		});	
		 });
	}
function refreshUnitTableWithFilter(filterValue) 
{
	var oResult = sap.ui.getCore().byId("serverResponseTV");
	oResult.setText("");
	var unitTable = sap.ui.getCore().byId("UnitDetailsBMR");
	
	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	
	viewData.Condition = [ {
		ColumnName : "Status",
		Value : [ "UNIT_QUEUED",
				"UNIT_STARTED",
				"UNIT_ON_HOLD" ],
		ConType : "or"
	},{
		ColumnName : "SelfProcessingAllowed",
		Value : "TRUE",ConType: "and"
	} ];
	viewData.Match = {
			CurrentOperationName:SHOPFLOOR_OPERATION_NAME,UnitKey : {
				UnitNumber : filterValue
			}
	};
	viewData.OrderBy = [ {ColumnName :
	"CreationTime",Desc:false}];
	viewData.Projection =UNIT_STATUS_PROJECTION;
	viewData.schemaName = schemaPackName;
	viewData.cdsName = cdsName;
$.ajax({
			type : "POST",
			url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",

			contentType : "application/json",
			data : JSON
					.stringify(viewData),
			dataType : "json",

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
				if(data.length>0)
				{
				unitBMRModel.setData({unitRows : data});

				unitTable.setModel(unitBMRModel);
				unitTable.bindRows("/unitRows");
			    //ChangingColors(unitTable);
				}
				else
					oResult.setText("Invalid Unit Number");

			},
		});
}


function addURLParams(url, paranName, paramValue) {
	url = url + paranName + '=' + paramValue + '&';

	return url;
}
