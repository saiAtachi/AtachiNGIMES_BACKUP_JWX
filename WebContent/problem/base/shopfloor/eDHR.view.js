sap.ui
		.jsview(
				"problem.base.shopfloor.eDHR",
				{
					getControllerName : function() {
						return "problem.base.shopfloor.eDHR";
					},
					createContent : function(oController) {
						var historyPrint=null;
						var dcsPrint=null;
						
						var consumptionPrint=null;
						var commentsPrint=null;
						var defectsPrint=null;
						var scrapLogPrint=null;
						var holdReleasePrint=null;
						var ncrLogPrint={};
						var checkTable1=null;
						var table2=null;
						var dcscolumn={}; 
						var dcsAllObject=[];
						var checkListAllObject=[];
						var unitKey = 0;

						var historyModel = new sap.ui.model.json.JSONModel();
						
						var layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',
							columns : 8,
							widths : [ '100px', '160px', '160px', '160px',
									'160px', '160px', '100px', '70px' ]
						});

						var layoutDCS = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1050px',
								});
						
						var layoutCheckList = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1050px',
								});

						var unitHistoryTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true
						});
						
						//unitHistoryTable.removeStyleClass("sapUiTableAriaRowSel");
						
						
						var consumptionTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var commentsTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var defectsTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var scrapTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var holdReleaseTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var ncrTable = new sap.ui.table.DataTable(

						{
							width : '1050px',
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true,
						});

						var unitKey = null;

						var unitNumberTF = new sap.ui.commons.TextField()
								.bindProperty("value", "eDHRModel>/UnitNumber");
						;

						var unitNumberTFLabel = new sap.ui.commons.Label({
							text : "Unit Number :"
						});
						// this function is use to search unit history.
						var searchHistoryButton = new sap.ui.commons.Button(
								{
									text : "Search eDHR",
									style : sap.ui.commons.ButtonStyle.Accept,
									press : function() {

										var unitHistoryCols = {
											"cols" : [
													{
														"ColumnName" : "Creation Time",
														"BindingAttribute" : "CreationTime"
													},
													{
														"ColumnName" : "Equipment Name",
														"BindingAttribute" : "Transactions/EquipmentName"
													},
													{
														"ColumnName" : "Production Line",
														"BindingAttribute" : "Transactions/ProductionLine"
													},
													{
														"ColumnName" : "Unit Status",
														"BindingAttribute" : "Status"
													},
													{
														"ColumnName" : "Operation Name",
														"BindingAttribute" : "CurrentOperationName"
													},
													{
														"ColumnName" : "QtyCreated",
														"BindingAttribute" : "QtyCreated"
													},
													{
														"ColumnName" : "QtyStarted",
														"BindingAttribute" : "QtyStarted"
													},
													{
														"ColumnName" : "QtyCompleted",
														"BindingAttribute" : "QtyCompleted"
													},
													{
														"ColumnName" : "Operator Name",
														"BindingAttribute" : "Transactions/EmployeeId"
													},
													{
														"ColumnName" : "ESignature By",
														"BindingAttribute" : "ESignature"
													}, ]
										};
										layoutDCS.removeAllRows();
										
										layoutCheckList.removeAllRows();
										selectedUnitNumber = unitNumberTF
												.getValue();
										if(selectedUnitNumber!=""){
								
										var viewData = {};
										viewData.EntityName = "Unit";
										viewData.Condition = [ {
											ColumnName : "UnitNumber",
											Value : selectedUnitNumber
										} ];
										// viewData.OrderBy = [ {ColumnName :
										// "UnitKey.UnitNumber",Desc:false}];
										viewData.Projection = {
											UnitKey : true,
											OrderItemObj : {
												OrderItemNumber : true,
												OrderKey : {
													OrderNumber : true,
													PlannedCompletionDate : true
												}
											}
										};
										viewData.TimeZone    = [{ColumnName :"PlannedCompletionDate"}];
										viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
								  		$.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

													contentType : "application/json",
													data : JSON
															.stringify(viewData),
													dataType : "json",

													beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {

														console.log("data==",
																data);
														if (data != null
																&& data.length > 0) {
															serverResponseTV.setText("");
															unitKey = data[0].UnitKey;
															unitKey1=unitKey;

															historyModel
																	.setData(data[0]);

															sap.ui
																	.getCore()
																	.setModel(
																			historyModel,
																			"unitModelValue");
														} else {
															serverResponseTV.setText("Invalid unit number.");
															orderNumberTV.setText("");
															rderItemNumberTV.setText("");
															plannedCompletionDateTV.setText("");
															unitKey = 0;
														}

														var viewData = {};
														viewData.EntityName = "UnitHistory";
														viewData.Condition = [ {
															ColumnName : "UnitKey.UnitKey",
															Value : unitKey
														} ];
														viewData.Projection = UNIT_HISTORY_PROJECTION;
														// viewData.Projection={CreationTime:true};
														viewData.TimeZone    = [{ColumnName :"CreationTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {
																		historyPrint=data;
																		
																		unitHistoryTable
																				.setVisibleRowCount(data.length + 1);

																		var unitHistoryModel = new sap.ui.model.json.JSONModel();

																		unitHistoryModel
																				.setData({
																					unitHistoryRows : data,
																					unitHistoryCols : unitHistoryCols
																				});

																		unitHistoryTable
																				.setModel(unitHistoryModel);

																		unitHistoryTable
																				.bindAggregation(
																						"columns",
																						"/unitHistoryCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		unitHistoryTable
																				.bindRows("/unitHistoryRows");

																		// DCS
																		// Table
																		// Started
																		// from
																		// here
																		if (unitKey != null) {

																			var viewData = {};
																			viewData.EntityName = "ConfigurationValues";
																			viewData.Condition = [ {
																				ColumnName : "ConfigurationAttribute.AttributeName",
																				Value : "DataCollectionSet"
																			}, {
																				ColumnName : "ConfigurationAttribute.EntityType",
																				Value : "Operation"
																			} ];
																			
																			
																			viewData.Projection = {
																				AttributeValues : true
																			};
																			$
																					.ajax({
																						type : "POST",
																						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																						contentType : "application/json",
																						data : JSON
																								.stringify(viewData),
																						dataType : "json",

																						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																								data) {
																							console
																									.log(
																											"Dcs Data",
																											data);

																							DataCollectionListArray = [];

																							var results = data;
																							console
																									.log(
																											"results length",
																											results.length);

																							if (results != null
																									&& results.length > 0) {

																								for (var index = 0; index < results.length; index++) {

																									var configDCSString = results[index].AttributeValues;
																									if (configDCSString != null
																											&& configDCSString != "") {
																										var configDCSStringArray = configDCSString
																												.split(";");

																										for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {

																											if (configDCSStringArray[indexDCS] != ""
																													&& DataCollectionListArray
																															.indexOf(configDCSStringArray[indexDCS]) == -1)
																												DataCollectionListArray[DataCollectionListArray.length] = configDCSStringArray[indexDCS];
																										
																										}
																									}

																								}
																							

																								for (var dcIndex = 0; dcIndex < DataCollectionListArray.length; dcIndex++) {

																								
																									loadDCSData(DataCollectionListArray[dcIndex]);
																								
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
																			/**************************Check List*********************/
																			
																			var viewData = {};
																			viewData.EntityName = "ConfigurationValues";
																			viewData.Condition = [ {
																				ColumnName : "ConfigurationAttribute.AttributeName",
																				Value : "CheckList"
																			} ];
																			viewData.Projection = {
																				AttributeValues : true
																			};
																			$
																					.ajax({
																						type : "POST",
																						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																						contentType : "application/json",
																						data : JSON
																								.stringify(viewData),
																						dataType : "json",

																						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																								data) {
																							console
																									.log(
																											"CheckList Data",
																											data);

																							 CheckListArray = [];

																							var results = data;
																							console
																									.log(
																											"results length",
																											results.length);

																							if (results != null
																									&& results.length > 0) {

																								for (var index = 0; index < results.length; index++) {

																									var configCheckListString = results[index].AttributeValues;
																									if (configCheckListString != null
																											&& configCheckListString != "") {
																										var configCheckListStringArray = configCheckListString
																												.split(";");

																										for (var indexCheckList = 0; indexCheckList < (configCheckListStringArray.length - 1); indexCheckList++) {

																											if (configCheckListStringArray[indexCheckList] != ""
																													&& CheckListArray
																															.indexOf(configCheckListStringArray[indexCheckList]) == -1)
																												CheckListArray[CheckListArray.length] = configCheckListStringArray[indexCheckList];
																										}
																									}

																								}
																								
																							

																								for (var clIndex = 0; clIndex < CheckListArray.length; clIndex++) {

																									loadCheckListData(CheckListArray[clIndex]);
																							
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
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},
																});

														var consumptionCols = {
															"cols" : [
																	{
																		"ColumnName" : "Part Name",
																		"BindingAttribute" : "ConsumedPart/PartName"
																	},
																	{
																		"ColumnName" : "Bom Item Name",
																		"BindingAttribute" : "BomItemKey/BomItemName"
																	},
																	{
																		"ColumnName" : "ConsumedQty",
																		"BindingAttribute" : "ConsumedQty"
																	},
																	{
																		"ColumnName" : "PlannedQty",
																		"BindingAttribute" : "PlannedQty"
																	},
																	{
																		"ColumnName" : "Consumption Start Time",
																		"BindingAttribute" : "ConsumptionStartTime"
																	},
																	{
																		"ColumnName" : "Consumption End Time",
																		"BindingAttribute" : "ConsumptionEndTime"
																	},
																	{
																		"ColumnName" : "Workflow Name",
																		"BindingAttribute" : "WorkflowKey/WorkflowName"
																	},
																	/*{
																		"ColumnName" : "WorkFlowStep",
																		"BindingAttribute" : "WorkFlowStep"
																	},
																	{
																		"ColumnName" : "Actions",
																		"BindingAttribute" : "Actions"
																	},*/
																	{
																		"ColumnName" : "Comments",
																		"BindingAttribute" : "Comments"
																	}, ]
														};

														var viewData = {};
														viewData.EntityName = "ConsumptionRecord";
														viewData.Condition = [ {
															ColumnName : "UnitKey.UnitKey",
															Value : unitKey
														} ];
														viewData.Projection = {
															ConsumedPart : {
																PartName : true
															},
															BomItemKey : {
																BomItemName : true,
																Sequence : true
															},
															ConsumedQty : true,
															PlannedQty : true,
															ConsumptionStartTime : true,
															ConsumptionEndTime : true,
															WorkflowKey:{WorkflowName:true},
															//WorkFlowStep : true,
															//Actions : true,
															Comments : true
														};
														viewData.TimeZone    = [{ColumnName :"ConsumptionStartTime"},{ColumnName :"ConsumptionEndTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {
																		console
																				.log(
																						"consiotion Data--",
																						data);
																		consumptionPrint=data;

																		var consumptionModel = new sap.ui.model.json.JSONModel();

																		consumptionModel
																				.setData({
																					consumptionRows : data,
																					consumptionCols : consumptionCols
																				});

																		consumptionTable
																				.setModel(consumptionModel);

																		consumptionTable
																				.bindAggregation(
																						"columns",
																						"/consumptionCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		consumptionTable
																				.setVisibleRowCount(data.length + 1);
																		consumptionTable
																				.bindRows("/consumptionRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});

														// getCommentsByUnitKey
														// with
														// parameters
														// unitKeyParam:
														// String as select
														// ContexId.employeeName
														// as
														// EmployeeName,Comment,CreationTime,CollectedAt

														var commentsCols = {
															"cols" : [
																	{
																		"ColumnName" : "Employee Name",
																		"BindingAttribute" : "ContextObj/EmployeeName"
																	},
																	{
																		"ColumnName" : "Comments",
																		"BindingAttribute" : "Comment"
																	},
																	{
																		"ColumnName" : "Creation Time",
																		"BindingAttribute" : "CreationTime"
																	},
																	{
																		"ColumnName" : "Collected At",
																		"BindingAttribute" : "CollectedAt"
																	}, ]
														};

														var viewData = {};
														viewData.EntityName = "Comments";
														viewData.Condition = [ {
															ColumnName : "UnitKey.UnitKey",
															Value : unitKey
														} ];
														viewData.Projection = {
															ContextObj : {
																EmployeeName : true
															},
															Comment : true,
															CreationTime : true,
															CollectedAt : true
														};
														// EmployeeName:true,Comments:
														// true,CreationTime:true,CollectedAt:true};
														viewData.TimeZone    = [{ColumnName :"CreationTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
													
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {
																		
																		commentsPrint=data;

																		console
																				.log(
																						"Comment Data",
																						data);
																		var commentsModel = new sap.ui.model.json.JSONModel();

																		commentsModel
																				.setData({
																					commentsRows : data,
																					commentsCols : commentsCols
																				});

																		commentsTable
																				.setModel(commentsModel);

																		commentsTable
																				.bindAggregation(
																						"columns",
																						"/commentsCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		commentsTable
																				.setVisibleRowCount(data.length + 1);
																		commentsTable
																				.bindRows("/commentsRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});

														var defectsCols = {
															"cols" : [
																	{
																		"ColumnName" : "Employee Name",
																		"BindingAttribute" : "DefectContext/EmployeeName"
																	},
																	{
																		"ColumnName" : "DefectCode",
																		"BindingAttribute" : "DefectCode"
																	},
																	{
																		"ColumnName" : "Creation Time",
																		"BindingAttribute" : "UnitHistoryObj/CreationTime"
																	},
																	{
																		"ColumnName" : "Operation Name",
																		"BindingAttribute" : "UnitHistoryObj/CurrentOperationName"
																	}, ]
														};

														var viewData = {};

														viewData.EntityName = "DefectLog";
														viewData.Match = {
															UnitHistoryObj : {
																UnitKey : {
																	UnitKey : unitKey
																}
															}
														};
														/*
														 * viewData.OrderBy = [ {
														 * ColumnName :
														 * "CreationTime", Desc :
														 * true } ];
														 */
														viewData.Projection = {
															DefectCode : true,
															DefectContext : {
																EmployeeName : true
															},
															UnitHistoryObj : {
																CurrentOperationName : true,
																CreationTime : true
															}
														};
														viewData.TimeZone    = [{ColumnName :"CreationTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {
																		defectsPrint=data;

																		console
																				.log(
																						"Defact Data",
																						data);
																		var defectsModel = new sap.ui.model.json.JSONModel();

																		defectsModel
																				.setData({
																					defectsRows : data,
																					defectsCols : defectsCols
																				});

																		defectsTable
																				.setModel(defectsModel);

																		defectsTable
																				.bindAggregation(
																						"columns",
																						"/defectsCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		defectsTable
																				.setVisibleRowCount(data.length + 1);
																		defectsTable
																				.bindRows("/defectsRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});
														// ScrapLog started from
														// here.
														var scrapCols = {
															"cols" : [
																	{
																		"ColumnName" : "Employee Name",
																		"BindingAttribute" : "ScrapUser"
																	},
																	{
																		"ColumnName" : "ScrapQty",
																		"BindingAttribute" : "ScrapQty"
																	},
																	{
																		"ColumnName" : "Scrap Time",
																		"BindingAttribute" : "ScrapTime"
																	},
																	{
																		"ColumnName" : "Scrap Reason Code",
																		"BindingAttribute" : "ScrapReasonCode"
																	}, ]
														};

														var viewData = {};
														viewData.EntityName = "UnitScrapLog";
														viewData.Condition = [ {
															ColumnName : "UnitKey.UnitKey",
															Value : unitKey
														} ];
														viewData.Projection = {
															ScrapUser : true,
															ScrapQty : true,
															ScrapTime : true,
															ScrapReasonCode : true
														};
														viewData.TimeZone    = [{ColumnName :"ScrapTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {

																		console
																				.log(
																						"ScrapLog Data-",
																						data);
																		var scrapModel = new sap.ui.model.json.JSONModel();
																		scrapLogPrint=data;
																		scrapModel
																				.setData({
																					scrapRows : data,
																					scrapCols : scrapCols
																				});

																		scrapTable
																				.setModel(scrapModel);

																		scrapTable
																				.bindAggregation(
																						"columns",
																						"/scrapCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		scrapTable
																				.setVisibleRowCount(data.length + 1);
																		scrapTable
																				.bindRows("/scrapRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});

														// Unit holdRelease
														// started from
														// here
														var holdReleaseCols = {
															"cols" : [
																	{
																		"ColumnName" : "Employee Name",
																		"BindingAttribute" : "HoldUser"
																	},
																	{
																		"ColumnName" : "HoldQty",
																		"BindingAttribute" : "HoldQty"
																	},
																	{
																		"ColumnName" : "Hold Time",
																		"BindingAttribute" : "HoldTime"
																	},
																	{
																		"ColumnName" : "Hold Reason Code",
																		"BindingAttribute" : "HoldReasonCode"
																	},

																	{
																		"ColumnName" : "Employee Name",
																		"BindingAttribute" : "ReleaseUser"
																	},
																	{
																		"ColumnName" : "ReleaseQty",
																		"BindingAttribute" : "ReleaseQty"
																	},
																	{
																		"ColumnName" : "Release Time",
																		"BindingAttribute" : "ReleaseTime"
																	},
																	{
																		"ColumnName" : "Release Reason Code",
																		"BindingAttribute" : "ReleaseReasonCode"
																	}, ]
														};

														var viewData = {};
														viewData.EntityName = "UnitHoldReleaseLog";
														viewData.Condition = [ {
															ColumnName : "UnitKey.UnitKey",
															Value : unitKey
														} ];
														viewData.Projection = {
															HoldUser : true,
															HoldQty : true,
															HoldTime : true,
															HoldReasonCode : true,
															ReleaseUser : true,
															ReleaseQty : true,
															ReleaseTime : true,
															ReleaseReasonCode : true
														};
														viewData.TimeZone    = [{ColumnName :"HoldTime"},{ColumnName :"ReleaseTime"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {

																		console
																				.log(
																						"Hold and scraplog Data-",
																						data);
																		var holdReleaseModel = new sap.ui.model.json.JSONModel();
																		holdReleasePrint=data;
																		holdReleaseModel
																				.setData({
																					holdReleaseRows : data,
																					holdReleaseCols : holdReleaseCols
																				});

																		holdReleaseTable
																				.setModel(holdReleaseModel);

																		holdReleaseTable
																				.bindAggregation(
																						"columns",
																						"/holdReleaseCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		holdReleaseTable
																				.setVisibleRowCount(data.length + 1);
																		holdReleaseTable
																				.bindRows("/holdReleaseRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});

														var ncrCols = {
															"cols" : [
																	{
																		"ColumnName" : "DCS Name",
																		"BindingAttribute" : "DCSObj/DcsName"
																	},
																	{
																		"ColumnName" : "OpenedAt",
																		"BindingAttribute" : "OpenedAt"
																	},
																	{
																		"ColumnName" : "OpenedBy",
																		"BindingAttribute" : "OpenedContextObj/EmployeeName"
																	},
																	{
																		"ColumnName" : "NotifiedTo",
																		"BindingAttribute" : "NotifiedTo"
																	},

																	{
																		"ColumnName" : "Notification",
																		"BindingAttribute" : "Notification"
																	},
																	{
																		"ColumnName" : "NotificationSent",
																		"BindingAttribute" : "NotificationSent"
																	},
																	{
																		"ColumnName" : "ClosedAt",
																		"BindingAttribute" : "ClosedAt"
																	},
																	{
																		"ColumnName" : "ClosedBy",
																		"BindingAttribute" : "ClosedContextObj/EmployeeName"
																	},

															]
														};
														// this view is use to get history of NCR Log.
														var viewData = {};
														viewData.EntityName = "NCRLog";
														viewData.Condition = [ {
															ColumnName : "UnitObj.UnitKey",
															Value : unitKey
														},{ColumnName:"Status",Value:"CLOSED"} ];
														viewData.Projection = {
															
															
															OpenedAt : true,
															NotifiedTo : true,
															Notification : true,
															NotificationSent : true,
															ClosedAt : true,
															
															DCSObj : {
																DcsName : true
															},
															OpenedContextObj : {
																EmployeeName:true
															},
															ClosedContextObj : {
																EmployeeName:true
															}
															
														};  
														viewData.TimeZone    = [{ColumnName :"OpenedAt"},{ColumnName :"ClosedAt"}];
														viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
												  		
														
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",

																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {

																		console
																				.log(
																						"NCR LOG Data-",
																						data);
																		var ncrModel = new sap.ui.model.json.JSONModel();

																		ncrModel
																				.setData({
																					ncrRows : data,
																					ncrCols : ncrCols
																				});
																		ncrLogPrint=data;
																		ncrTable
																				.setModel(ncrModel);

																		ncrTable
																				.bindAggregation(
																						"columns",
																						"/ncrCols/cols",
																						function(
																								sId,
																								oContext) {
																							var textTV = new sap.ui.commons.TextView();

																							var bindString = oContext
																									.getProperty("BindingAttribute");
																							return new sap.ui.table.Column(
																									sId,
																									{
																										label : "{ColumnName}",
																										template : textTV
																												.bindText(bindString),
																										sortProperty : bindString,
																										filterProperty : bindString

																									});
																						});
																		ncrTable
																				.setVisibleRowCount(data.length + 1 + 1);
																		ncrTable
																				.bindRows("/ncrRows");
																	},
																	error : function(
																			response) {
																		console
																				.log(
																						"Request Failed==>",
																						response);

																	},

																});

													},

													error : function(response) {
														console
																.log(
																		"Request Failed==>",
																		response);

													},

												});
								  		
								  		
								  		
									}else{
										serverResponseTV.setText("Please enter the unit number !");
										
									}

									}
								});
						// this function is use to load dcs data.
						function loadDCSData(dcsName) {
							
							console.log("check print dcs table ",dcsName);

							var viewData = {};
							viewData.EntityName = "DataCollectionSetAttribute";
							viewData.Condition = [ {
								ColumnName : "DcsName",
								Value : dcsName
							} ];
							viewData.Projection = {
								DcsName:true,
								AttributeName : true,
								AttributeType : true,
								Length : true,
								Precision : true,
								LowerLimit : true,
								UpperLimit : true,
								DefaultValue : true
							};
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",

										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											//dcscolumn={};
											dcscolumn=data;
											console.log("DCS DATA-", dcscolumn);
											console.log("DCSTABLE DATA-", data);
											

											var dcsModel = new sap.ui.model.json.JSONModel();
											var dcsCols = data;
										if (data != null && data.length > 0) {

												var firstColumn = [ {
													"AttributeName" : "SerialNumber",
													"ModifiedAttributeName" : "SerialNumber"

												}/*,{
													"AttributeName" : "OperationName",
													"ModifiedAttributeName" : "OperationName"

												},{
													"AttributeName" : "CurrentTime",
													"ModifiedAttributeName" : "CurrentTime"

												}*/ ];
												for (var index = 0; dcsCols.length > index; index++) {
													var currentRow = dcsCols[index];
													console.log("chk----->",currentRow);
													if (currentRow.AttributeName != null
															&& currentRow.LowerLimit != null
															&& currentRow.UpperLimit != null) {
														dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
																+ "["
																+ currentRow.LowerLimit
																+ " - "
																+ currentRow.UpperLimit
																+ ","
																+ "Def:"
																+ currentRow.DefaultValue
																+ "]";
														firstColumn
																.push(dcsCols[index]);
													} else if (currentRow.AttributeName != null) {
														dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
																+ "["
																+ "Def:"
																+ currentRow.DefaultValue
																+ "]";
														firstColumn
																.push(dcsCols[index]);
													}

													if (currentRow.AttributeType != null
															&& currentRow.AttributeType == "LocalDate")

													{
														dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
																+ "["
																+ "Def:"
																+ currentRow.DefaultValue
																+ "]";
														firstColumn
																.push(dcsCols[index]);

													}
													
													
												}
											

												var operationColumn = {
													"AttributeName" : "OperationName",
													"ModifiedAttributeName" : "OperationName"

												};
												
												firstColumn.push(operationColumn);
												var equipmentColumn = {
														"AttributeName" : "EquipmentName",
														"ModifiedAttributeName" : "EquipmentName"

													};
													
													firstColumn.push(equipmentColumn);
												var currentimeColumn = {
														"AttributeName" : "DataCollectedTime",
														"ModifiedAttributeName" : "DataCollectedTime"

													};
												firstColumn.push(currentimeColumn);
												dcsCols = firstColumn;

												console.log("dcsCols", dcsCols);
												console
														.log("unitKey inside DCS="
																+ unitKey);

												
												
												
												
												var viewData = {};
												viewData.EntityName = dcsName;
												 viewData.Condition =
												// [{ColumnName :
												// "UnitKey.UnitKey",Value
												/// :SHOPFLOOR_DCS_UNIT_KEY}];
												viewData.Projection = { };
												viewData.Cmd = "GET";
												viewData.UnitKey = unitKey;
												viewData.EquipmentName = "";

												$
														.ajax({
															type : "POST",
															url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

															contentType : "application/json",
															data : JSON
																	.stringify(viewData),
															dataType : "json",

															beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																	data) {
																
														
																console
																		.log("dcsVals"
																				+ JSON
																						.stringify(data)
																				+ data.length);

																if (data != null
																		&& data.length > 0) {
																	
																	var table = new sap.ui.table.DataTable(

																			{
																				width : '1030px',

																				selectionMode : sap.ui.table.SelectionMode.Single,
																				editable : true,
																			});
																	layoutDCS
																			.createRow(createPanelAndAddObject(
																					dcsName,
																					table));

																	for (var i = 0; i < data.length; i++) {

																		for (key in data[i]) {
																			var textValue = data[i][key];

																			if (typeof textValue !== "object"
																					&& typeof textValue === "string"
																					&& textValue
																							.indexOf("/Date(") > -1) {

																				var startIndex = textValue
																						.indexOf("(");
																				var endIndex = textValue
																						.indexOf(")");
																				var tempValue = textValue
																						.substring(
																								startIndex + 1,
																								endIndex);
																				var tempDate = new Date(
																						parseInt(tempValue));

																				data[i][key] = tempDate
																						.toDateString();
																			}
																		}
																	}

																	dcsModel
																			.setData({
																				dcsCols : dcsCols,
																				dcsRows : data
																			});
																	var printDcs={};
																	printDcs.Name=dcsName;
																	printDcs.Column=dcsCols;
																	printDcs.Rows=data;
																	dcsAllObject[dcsAllObject.length]=printDcs;
																	console.log("ALL DCS DATA--->",dcsAllObject);

																	table
																			.setModel(dcsModel);
																	/*
																	 * if
																	 * (dcsCols.length >
																	 * 7) table
																	 * .setWidth((dcsCols.length *
																	 * 100) +
																	 * "px");
																	 * else
																	 * table
																	 * .setWidth((7 *
																	 * 100) +
																	 * "px");
																	 */

																	table
																			.bindAggregation(
																					"columns",
																					"/dcsCols",
																					function(
																							sId,
																							oContext) {
																						var textTF = new sap.ui.commons.TextField();
																						textTF
																								.setEditable(false);
																						return new sap.ui.table.Column(
																								sId,
																								{
																									label : "{ModifiedAttributeName}",
																									template : textTF
																											.bindValue(oContext
																													.getProperty("AttributeName")),

																								});
																					});
																	table
																			.setVisibleRowCount(data.length);
																	table
																			.bindRows("/dcsRows");
																}

															}

														});
											}

										}
									});

						}
						
						
						
						
						
						
						

						var checkListCols = {
								"cols" : [
										{
											"ColumnName" : "CheckList Item Name",
											"BindingAttribute" : "CheckListItemName"
										},
										{
											"ColumnName" : "CheckList Status",
											"BindingAttribute" : "CheckListItemValue"
										}

								]
							};
						
						// this function is use to load dcs data.
						function loadCheckListData(checkListName) {

					

												var viewData = {};
												viewData.EntityName = "CheckListData";
												viewData.Condition = [ {
													ColumnName : "UnitKey",
													Value : unitKey
												}, {
													ColumnName : "CheckListName",
													Value : checkListName
												}  ];
												
												viewData.Projection = {
														
														//CheckListName:true,
														CheckListItemName : true,
														CheckListItemValue : true,
														
														
													};
													
													$
															.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

																contentType : "application/json",
																data : JSON
																		.stringify(viewData),
																dataType : "json",

																beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																		data) {

																	console
																			.log(
																					"Check List Data-",
																					data);
																	var checkListModel = new sap.ui.model.json.JSONModel();
																	
																	
															
																	if (data != null
																			&& data.length > 0) {
																		
																	var checkListTable = new sap.ui.table.DataTable(

																			{
																				width : '1030px',

																				selectionMode : sap.ui.table.SelectionMode.Single,
																				editable : true,
																			});
																	layoutCheckList
																	.createRow(createPanelAndAddObject(
																			checkListName,
																			checkListTable));
																	
																	checkListModel
																			.setData({
																				checkListRows : data,
																				checkListCols : checkListCols
																			});
																	
																	var printchk={};
																	printchk.Name=checkListName;
																	//printchk.Column=dcsCols;
																	printchk.Rows=data;
																	checkListAllObject[checkListAllObject.length]=printchk;

																	checkListTable
																			.setModel(checkListModel);

																	checkListTable
																			.bindAggregation(
																					"columns",
																					"/checkListCols/cols",
																					function(
																							sId,
																							oContext) {
																						var textTV = new sap.ui.commons.TextView();

																						var bindString = oContext
																								.getProperty("BindingAttribute");
																						return new sap.ui.table.Column(
																								sId,
																								{
																									label : "{ColumnName}",
																									template : textTV
																											.bindText(bindString),
																									sortProperty : bindString,
																									filterProperty : bindString

																								});
																					});
																	checkListTable
																			.setVisibleRowCount(data.length + 1 + 1);
																	checkListTable
																			.bindRows("/checkListRows");
																	}
																}
															});
													
													
						}
						
															
			
						
						var orderNumberTV = new sap.ui.commons.TextView()
								.bindProperty("text",
										"unitModelValue>/OrderItemObj/OrderKey/OrderNumber");
						var orderNumberTVLabel = new sap.ui.commons.Label({
							text : "Order Number :"
						});

						var plannedCompletionDateTV = new sap.ui.commons.TextView()
								.bindProperty("text",
										"unitModelValue>/OrderItemObj/OrderKey/PlannedCompletionDate");
						var plannedCompletionDateTVLabel = new sap.ui.commons.Label(
								{
									text : "Planned Completion Date :"
								});

						var rderItemNumberTV = new sap.ui.commons.TextView()
								.bindProperty("text",
										"unitModelValue>/OrderItemObj/OrderItemNumber");
						var rderItemNumberTVLabel = new sap.ui.commons.Label({
							text : "Order Item Number :"
						});

						var serverResponseTV = sap.ui.getCore().byId(
								"UnitHistoryStatus");
						if (serverResponseTV === undefined)
							serverResponseTV = new sap.ui.commons.TextView(
									"UnitHistoryStatus", {
										tooltip : "Results"
									});
						serverResponseTV.setText("");
					
						
						// this function is use to print eDHR page.
						var printButton = new sap.ui.commons.Button(
								{
									text : "Print",
									style : sap.ui.commons.ButtonStyle.Accept,
									press : function() {
										
									
										 var sOption="toolbar=yes,location=yes,directories=yes,menubar=yes,";
							               sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
							             var unitNo=unitNumberTF.getValue();
							             var orderNo=orderNumberTV.getText();
							             var orderItemNo=rderItemNumberTV.getText();
							             var pcDate=plannedCompletionDateTV.getText();
							              winprint=window.open("","NGIMES",sOption);
							              
							               winprint.document.write("<html>");
							               winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
							            	winprint.document.write("</head>");
							               
							               winprint.document.write("<body background=Lightblue>");
							             
							               winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();return false" />');
							           
							               winprint.document.write('<center><h2 style="font-family:Arial;">eDHR Report</h2></center>');
							              
							               winprint.document.write("<table ><tr><td>Unit Number          </td><td>:"+unitNo+"</td></tr>");
							               winprint.document.write("<tr><td>Order Number        </td><td>:"+orderNo+"</td></tr>");
							               winprint.document.write("<tr><td>OrderItem Number    </td><td>:"+orderItemNo+"</td></tr>");
							               winprint.document.write("<tr><td>PlanedCompletionDate </td><td>:"+pcDate+"</td></tr></table>");
							               
							           
							             //*********Start  Unit History Print**************//*  
							             var unitData=historyPrint;
							             var table1="<h3>Unit History</h3>" +
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operator Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" +
							              		"</tr>";
							             for(var i=0;i<unitData.length;i++){
							            	 table1+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].CreationTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].Transactions.EquipmentName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].Transactions.ProductionLine)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].Status)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].CurrentOperationName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].QtyCreated)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].QtyStarted)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].QtyCompleted)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].Transactions.EmployeeId)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(unitData[i].ESignature)+'</td>'+
							              		'</tr>';
							            	 
							               }
							             winprint.document.write('</table>');
							             
							           
							             
							             //*********Start  Data Collection Set Print**************//*  
							        
							              var table2="<table style='border-collapse:collapse; border:3px solid black;'width='100%' >" +
							            				"<tr><h3>DataCollection</h3></tr>" ;
							              for (var index = 0; index<dcsAllObject.length; index++) {
							            	  var currentRow =dcsAllObject[index].Column;			
							            	  table2+="<p>"+dcsAllObject[index].Name+"</p>";
							            	  table2+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" ;
													for(i=0;i<currentRow.length;i++){
														 table2+="<th style='border : 2px solid black;' width='8%'>"+currentRow[i].ModifiedAttributeName+"</th>" ;
											            	}
															var row=dcsAllObject[index].Rows;
											            	table2+="<tr>";
											            		for(i=0;i<currentRow.length;i++){
											            			table2+="<td ><table style='border : 1px solid black;' width='100%'><th>";
											            				for (var checkIndex = 0; checkIndex < row.length; checkIndex++) {
															      		 	 table2+="<tr ><td style='border : 1px solid black;' width='100%'>"+(row[checkIndex][currentRow[i].AttributeName])+"</td></tr>";
													           				}
											            	table2+="</th></table></td>";
											            }
											   	 table2+="</tr>";
											   	 table2+="</tr>";
											     table2+="</table>";									            	 		
											}
							              winprint.document.write('</table>');
							             
							             
							             
							             //*********Start  CheckList Print**************//*  
							        
							              var table3="<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            				"<tr><h3>CheckList</h3></tr>" ;
							              for (var clIndex = 0; clIndex < checkListAllObject.length; clIndex++) {
							            	  var currentRow =checkListAllObject[clIndex].Rows;	
									        	 table3+="<p>"+checkListAllObject[clIndex].Name+"</p>";
							         
									        	 table3+="<table style='border-collapse:collapse; border:2px solid black;'width='100%'><tr>" +
									    
							            	 		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Item Name</th>" +
							            	 		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CheckList Status</th></tr>" ; 					
									        	 for (var checkIndex = 0; checkIndex < currentRow.length; checkIndex++) {
									            		
									            			table3+="<tr td style='border : 2px solid black;'>" +
									            				
									            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(currentRow[checkIndex].CheckListItemName)+'</td>'+
									            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(currentRow[checkIndex].CheckListItemValue)+'</td>'+	
									            					"</tr>";
									            		 		}
									            		 	
									            	 table3+="</table>";
									            	 
													}
								            	   winprint.document.write('</table>');
							             
							             
							             
							             //*********Start  Consumption Print**************//*  
							             var consumData=consumptionPrint;
							             var table4=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>Consumption</h3><tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Part Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Bom Item Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ConsumedQty</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlannedQty</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Consumption Start Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Consumption End Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Workflow Name</th>" +
							            		/*"<th style='border : 2px solid black;padding: 5px;text-align: left;'>WorkFlowStep</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Actions</th>" +*/
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" +
							              		"</tr>";
							             for(var i=0;i<consumData.length;i++){
							            	
							            	 table4+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].ConsumedPart.PartName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].BomItemKey.BomItemName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].ConsumedQty)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].PlannedQty)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].ConsumptionStartTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].ConsumptionEndTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].WorkflowKey.WorkflowName)+'</td>'+
							              		/*"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].WorkFlowStep)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].Actions)+'</td>'+*/
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(consumData[i].Comments)+'</td>'+
							              		'</tr>';
							               }
							             winprint.document.write('</table>');
							             
							             
							             //*********Start  Comments Print**************//*  
							             var commentData=commentsPrint;
							             var table5=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>Comments</h3><tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Comments</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Collected At</th>" +
							            		"</tr>";
							             
							            
							             for(var i=0;i<commentData.length;i++){
							            	
							            	 table5+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(commentData[i].ContextObj.EmployeeName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(commentData[i].Comment)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(commentData[i].CreationTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(commentData[i].CollectedAt)+'</td>'+
							              		'</tr>';
							               }
							             winprint.document.write('</table>');
							             
							    
							             
									       //*********Start  Defects Print**************//*  
							             var defectData=defectsPrint;
							             var table6=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>Defects</h3><tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DefectCode</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Namet</th>" +
							            		"</tr>";
							             
							            
							             for(var i=0;i<defectData.length;i++){
							            	
							            	 table6+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(defectData[i].DefectContext.EmployeeName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(defectData[i].DefectCode)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(defectData[i].UnitHistoryObj.CreationTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(defectData[i].UnitHistoryObj.CurrentOperationName)+'</td>'+
							              		'</tr>';
							               }
							             winprint.document.write('</table>');
							     
							             

									       //*********Start  Scrap Log Print**************//*  
							             var scrapData=scrapLogPrint;
							             var table7=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>Scrap Log</h3><tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ScrapQty</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Scrap Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Scrap Reason Code</th>" +
							            		"</tr>";
							             
							            
							             for(var i=0;i<defectData.length;i++){
							            	
							            	 table7+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(scrapData[i].ScrapUser)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(scrapData[i].ScrapQty)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(scrapData[i].ScrapTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(scrapData[i].ScrapReasonCode)+'</td>'+
							              		'</tr>';
							               }
							             winprint.document.write('</table>');
							             
							           

									       //*********Start  Hold Release Log Print**************//*  
							             var holdReleaseData=holdReleasePrint;
							             var table8=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>HoldRelease Log</h3></tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>HoldQty</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Hold Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Hold Reason Code</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReleaseQty</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Release Time</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Release Reason Code</th>" +
							              		"</tr>";
							             for(var i=0;i<holdReleaseData.length;i++){
							            	 table8+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].HoldUser)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].HoldQty)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].HoldTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].HoldReasonCode)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].ReleaseUser)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].ReleaseQty)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].ReleaseTime)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(holdReleaseData[i].ReleaseReasonCode)+'</td>'+
							              		'</tr>';
							            	 
							            	
							            	
							               }
							             winprint.document.write('</table>');
							             
							     
							             
							             //*********Start  NCR Log Print**************//*  
							             var ncrLogData=ncrLogPrint;
							             console.log("NCR check",ncrLogData);
							             var table9=
							            		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							            		"<tr><h3>NCR Log</h3></tr>" +
							            		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.NO</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>DCS Name</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedAt</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OpenedBy</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>NotifiedTo</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Notification</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>NotificationSent</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedAt</th>" +
							            		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ClosedBy</th>" +
							              		"</tr>";
							             for(var i=0;i<ncrLogData.length;i++){
							            	 
							            	 if((ncrLogData[i].ClosedContextObj.EmployeeName)!=undefined){
							            	 table9+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].DCSObj.DcsName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].OpenedAt)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].OpenedContextObj.EmployeeName)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].NotifiedTo)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].Notification)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].NotificationSent)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].ClosedAt)+'</td>'+
							              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].ClosedContextObj.EmployeeName)+'</td>';
							            	 }else{
							            		 var employeeNullvalue="";
							            		 table9+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(i+1)+"</td>" +
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].DCSObj.DcsName)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].OpenedAt)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].OpenedContextObj.EmployeeName)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].NotifiedTo)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].Notification)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].NotificationSent)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(ncrLogData[i].ClosedAt)+'</td>'+
								              		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+employeeNullvalue+'</td>'; 
							            		 
							            	 }
							              		table9+='</tr>';
							            	 
							            	
							            	
							               }
							             winprint.document.write('</table>');
							            
							             
							             winprint.document.write(table1+table2+table3+table4+table5+table6+table7+table8+table9);
							           
							             winprint.document.write('</body></html>');
							            
							          
							             winprint.window.stop();
							            
							           
									
								
								}
								});

						
						 clearallFields();
						 function clearallFields()
						 {		
							 //unitNumberBtn.setEnabled(false);
							 //unitNumberTF.setText("");
							 
							 orderNumberTV.setText("");
							 rderItemNumberTV.setText("");
							 plannedCompletionDateTV.setText("");							 
							 serverResponseTV.setText("");
							 historyModel.setData("");
							 sap.ui.getCore().setModel(historyModel,"unitModelValue");
							 
							 unitHistoryTable.destroyNoData();
							 ncrTable.destroyNoData();
							//layoutDCS.destroyNoData();
							 consumptionTable.destroyNoData();
							//layoutCheckList.destroyNoData();
							 commentsTable.destroyNoData();
							 defectsTable.destroyNoData();
							 scrapTable.destroyNoData();
							 holdReleaseTable.destroyNoData();
							 
							 
							 unitHistoryTable.clearSelection();	
							 ncrTable.clearSelection();	
							//layoutDCS.clearSelection();	
							 consumptionTable.clearSelection();	
							//layoutCheckList.clearSelection();	
							 commentsTable.clearSelection();	
							 defectsTable.clearSelection();	
							 scrapTable.clearSelection();	
							 holdReleaseTable.clearSelection();	
							 
														
						 }
						
						
						layout.createRow(unitNumberTFLabel, unitNumberTF,
								searchHistoryButton, printButton);
						layout.createRow(orderNumberTVLabel, orderNumberTV,
								rderItemNumberTVLabel, rderItemNumberTV,
								plannedCompletionDateTVLabel,
								plannedCompletionDateTV);
						var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(10);
						serverResponseMLC.addContent(serverResponseTV);
						layout.createRow(serverResponseMLC);

						var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						unitStatusCellMLC.setColSpan(10);
						unitStatusCellMLC.addContent(createPanelAndAddObject(
								"Unit History", unitHistoryTable));
						layout.createRow(unitStatusCellMLC);

						var dcsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						dcsCellMLC.setColSpan(10);
						dcsCellMLC.addContent(createPanelAndAddObject(
								"Data Collection Set", layoutDCS));
						layout.createRow(dcsCellMLC);
						
						var checkListCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						checkListCellMLC.setColSpan(10);
						checkListCellMLC.addContent(createPanelAndAddObject(
								"Check Lists", layoutCheckList));
						layout.createRow(checkListCellMLC);

						var consumptionCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						consumptionCellMLC.setColSpan(10);
						consumptionCellMLC.addContent(createPanelAndAddObject(
								"Consumption", consumptionTable));
						layout.createRow(consumptionCellMLC);

						var commentsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						commentsCellMLC.setColSpan(10);
						commentsCellMLC.addContent(createPanelAndAddObject(
								"Comments", commentsTable));
						layout.createRow(commentsCellMLC);

						var defectsCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						defectsCellMLC.setColSpan(10);
						defectsCellMLC.addContent(createPanelAndAddObject(
								"Defects", defectsTable));
						layout.createRow(defectsCellMLC);

						var scrapCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						scrapCellMLC.setColSpan(10);
						scrapCellMLC.addContent(createPanelAndAddObject(
								"Scrap Log", scrapTable));
						layout.createRow(scrapCellMLC);

						var holdReleaseCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						holdReleaseCellMLC.setColSpan(10);
						holdReleaseCellMLC.addContent(createPanelAndAddObject(
								"HoldRelease Log", holdReleaseTable));
						layout.createRow(holdReleaseCellMLC);

						var ncrCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						ncrCellMLC.setColSpan(10);
						ncrCellMLC.addContent(createPanelAndAddObject(
								"NCR Log", ncrTable));
						layout.createRow(ncrCellMLC);

						return layout;
					}
				});

function createPanelAndAddObject(panelDesc, contentObj) {
	var panel = new sap.ui.commons.Panel();
	panel.setTitle(new sap.ui.core.Title({
		text : panelDesc
	}));
	panel.addStyleClass("SP_EDHR_UnitHistoryTable");
	panel.removeAllContent();
	panel.addContent(contentObj);
	return panel;
}