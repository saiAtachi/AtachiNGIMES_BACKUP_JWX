var selectedRowIndex = -1;
var unitModel = new sap.ui.model.json.JSONModel();
sap.ui.controller(
				"com.atachi.base.shopfloor.ProcessBMRNew",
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

						unitTable
								.attachRowSelect(function(event) {
									selectedRowIndex = event
											.getParameter("rowContext");


								});
						unitTable.clearSelection();
					},
					startUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_QUEUED") {
							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
							aUrl1 = addURLParams(aUrl1, 'Unit_Start_Allowed_Before_Part_Issue', Unit_Start_Allowed_Before_Part_Issue);
							aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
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
									unitModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							aUrl1 = addURLParams(aUrl1, 'orderNumber',
									unitModel
									.getProperty("OrderNumber",
											selectedRowIndex));
							 aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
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

						var status = unitModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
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
									unitModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							 aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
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

						var status = unitModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
									.getProperty("UnitStatusKey",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'currentOperationName',
									SHOPFLOOR_OPERATION_NAME);
							aUrl1 = addURLParams(aUrl1, 'holdReleaseReason',
									reasonCodeDropBox.getValue());
							aUrl1 = addURLParams(aUrl1, 'qty',
									unitModel.getProperty("QtyStarted",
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
									unitModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							 aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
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
					}

					,
					releaseUnit : function() {

						var oResult = sap.ui.getCore().byId("serverResponseTV");

						var status = unitModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_ON_HOLD") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';

							aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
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
									unitModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							 aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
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
						var status = unitModel.getProperty("Status",
								selectedRowIndex);
						if (status == "UNIT_STARTED") {

							var aUrl1 = '/'+schemaPackName+'/xsds/shopfloor/StandardActionsService.xsjs?';
							
					         aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
							aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');

							aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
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

							aUrl1 = addURLParams(aUrl1, 'equipmentName',
									CONTEXT_OBJECT.EquipmentName);
							aUrl1 = addURLParams(aUrl1, 'operationName',
									CONTEXT_OBJECT.OperationName);
							aUrl1 = addURLParams(aUrl1, 'productionLine',
									CONTEXT_OBJECT.ProductionLineName);
							aUrl1 = addURLParams(aUrl1, 'workFlowName',
									unitModel
									.getProperty("WorkFlowName",
											selectedRowIndex));
							aUrl1 = addURLParams(aUrl1, 'factoryId',
									CONTEXT_OBJECT.FactoryName);
							aUrl1 = addURLParams(aUrl1, 'employeeId',
									sessionUserId);
							 aUrl1 = addURLParams(aUrl1, 'schemaName', schemaPackName);
					         aUrl1 = addURLParams(aUrl1, cdsName,cdsName);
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
			
			unitModel.setData({
				unitRows : data
			});

			unitTable.setModel(unitModel);
			unitTable.bindRows("/unitRows");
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
				unitModel.setData({unitRows : data});

				unitTable.setModel(unitModel);
				unitTable.bindRows("/unitRows");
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
