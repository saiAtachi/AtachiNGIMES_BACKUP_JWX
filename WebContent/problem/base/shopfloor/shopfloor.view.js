
var Unit_Start_Allowed_Before_Part_Issue=false;

var UNIT_STATUS_PROJECTION = {
	CurrentOperationName : true,
	QtyCreated : true,
	QtyStarted : true,
	WorkFlowName : true,
	UnitStatusKey : true,
	Status : true,
	CreationTime : true,
	UnitKey : {
		UnitNumber : true,
		UnitKey : true,
		PartKey : true,
		OrderItemObj : {
			OrderItemNumber : true,
			BomKey : true,
			OrderKey : {
				OrderNumber : true,
				ERPOrderNumber : true,
				PlannedCompletionDate : true
			}
		}
	},
	Transactions : {
		EmployeeId : true,

	}
};

var UNIT_HISTORY_PROJECTION = {
	UnitKey : {
		UnitNumber : true
	},
	CurrentOperationName : true,
	QtyCreated : true,
	QtyStarted : true,
	QtyCompleted : true,
	WorkFlowName : true,
	UnitHistoryKey : true,
	Status : true,
	ESignature : true,
	CreationTime : true,

	Transactions : {
		EmployeeId : true,
		EquipmentName : true,
		ProductionLine : true
	}
};

sap.ui
		.jsview(
				"problem.base.shopfloor.shopfloor",
				{

					getControllerName : function() {
						return "problem.base.shopfloor.shopfloor";
					},

					createContent : function(oController) {

						if (ACTIVE_CONFIGURATION_OBJ.IndustryObject != undefined) {
							var shopfloorTreeCell = new sap.ui.commons.layout.MatrixLayoutCell();
							var shopfloorTreeLayout = new sap.ui.layout.VerticalLayout(
									{
										width : "210px"
									});

							// Main shopfloor tree design and initialization
							var shopfloorTree = new sap.ui.commons.Tree({

							});
							shopfloorTree.setShowHeader(false);
							shopfloorTree.setWidth("200px");
							shopfloorTree.setShowHeaderIcons(true);
							shopfloorTree.setShowHorizontalScrollbar(false);
							shopfloorTree.destroyNodes();
							var industryType = ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName;
							var shopfloorTreePanel = new sap.ui.commons.Panel();
							if (industryType.toLowerCase() == "all")
								shopfloorTreePanel
										.setTitle(new sap.ui.core.Title({
											text : "Shop Floor Objects"
										}));
							else
								shopfloorTreePanel
										.setTitle(new sap.ui.core.Title(
												{
													text : ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
												}));

							var entityTypeList = [];

							function loadShopFloor() {

								var viewSFData = {};
								viewSFData.EntityName = "ConfigurationValues";
								viewSFData.Match = {
									/*
									 * ConfigurationAttribute : { AttributeName :
									 * "SHOPFLOOR ITEMS" },
									 */
									EntityName : ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
								};

								viewSFData.Projection = {
									EntityName : true,
									AttributeValues : true,ConfigurationAttribute:{AttributeName:true}

								};

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewSFData),
											dataType : "json",

										success : function(spItems) {

												console.log(
														"Shop floor Items=",
														spItems);

												for (var i = 0; i < spItems.length; i++) {

													var dataListStr = spItems[i].AttributeValues;

													if (spItems[i].ConfigurationAttribute.AttributeName == "SHOPFLOOR ITEMS") {

														entityTypeList = dataListStr
																.split(";");

														// var entityTypeList =
														// SHOPFLOOR_TREENODES.TreeNodes;
														if (entityTypeList != null
																&& entityTypeList.length > 0) {

															for (var index = 0; entityTypeList.length > index; index++) {

																if (entityTypeList[index] != "") {
																	var node = new sap.ui.commons.TreeNode(
																			{
																				text : entityTypeList[index],
																				expanded : true,
																				selected : exploreNodeView
																			});

																	shopfloorTree
																			.addNode(node);
																}

															}

															shopfloorTreeLayout
																	.addContent(shopfloorTree);

															shopfloorTreePanel
																	.addContent(shopfloorTreeLayout);
															shopfloorTreePanel
																	.setHeight("494px");
															shopfloorTreeCell
																	.addContent(shopfloorTreePanel);
														}
													}else if(spItems[i].ConfigurationAttribute.AttributeName=="Unit_Start_Allowed_Before_Part_Issue")
														{
														
														if(dataListStr=='true')
															{
															Unit_Start_Allowed_Before_Part_Issue=true;
															}
														
														}
												}

											}
										});

							}
							loadShopFloor();

							function exploreNodeView(oControlEvent) {
								var selectedNodeName = oControlEvent
										.getSource().getText();
								console.log("selectedNodeName="
										+ selectedNodeName);
								var entityTypeList = SHOPFLOOR_TREENODES.TreeNodes;

								for (var index = 0; entityTypeList.length > index; index++) {
									if (selectedNodeName == entityTypeList[index].Node) {
										var selectedViewName = entityTypeList[index].ViewName;
										console.log("selectedViewName="
												+ selectedViewName);

										var viewObject = createPanelAndView(
												selectedNodeName,
												"problem.base.shopfloor."
														+ selectedViewName);

										shopfloorMainCell.removeAllContent();
										shopfloorMainCell
												.addContent(viewObject);

									}
								}

							}

							var shopfloorLayout = new sap.ui.commons.layout.MatrixLayout(
									{
										layoutFixed : true,
										width : '1315px',
										columns : 2,
										widths : [ '220px', '1095px' ]
									});

							shopfloorTreeCell.setRowSpan(5);
							shopfloorTreeCell
									.setVAlign(sap.ui.commons.layout.VAlign.Top);

							var shopfloorMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
							shopfloorMainCell
									.setVAlign(sap.ui.commons.layout.VAlign.Top);

							shopfloorLayout.createRow(shopfloorTreeCell,
									shopfloorMainCell);
							/*
							 * //SHOPFLOOR_OPERATION_NAME =
							 * CONTEXT_OBJECT.OperationName;
							 * 
							 * var contextData = {}; contextData.EntityName =
							 * "Context"; contextData.Condition = [{ColumnName :
							 * "EmployeeName",Value : sessionUserId}];
							 * contextData.OrderBy = [{ColumnName :
							 * "ContextId",Desc : true}];
							 * 
							 * $.ajax({ type : "POST", url :
							 * "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
							 * 
							 * contentType : "application/json", data :
							 * JSON.stringify(contextData), dataType : "json",
							 * 
							 * beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(resultJSON) { CONTEXT_OBJECT =
							 * resultJSON[0]; SHOPFLOOR_OPERATION_NAME =
							 * CONTEXT_OBJECT.OperationName;
							 * 
							 * 
							 * },});
							 */
							if (CONTEXT_OBJECT == null) {
								try {
									var contextPage = sap.ui
											.view({

												viewName : "problem.base.designer.context.context",
												type : sap.ui.core.mvc.ViewType.JS
											});
									// var context =
									// createPanelAndView(contextPage);
									var panel = new sap.ui.commons.Panel();
									panel.setTitle(new sap.ui.core.Title({
										text : "Change Context"
									}));
									panel.removeAllContent();
									panel.addContent(contextPage);
									shopfloorMainCell.removeAllContent();
									shopfloorMainCell.addContent(panel);
								} catch (e) {
								}

							}
							return shopfloorLayout;
						} else {
							mbox(
									"WARNING",
									"Industry was not Configured",
									"Industry was not configured in the Active Configuration.Please check in Desinger Configuration.");
						}
					}

				});

function createPanelAndView(panelDesc, viewName) {
	var panel = new sap.ui.commons.Panel();
	panel.setTitle(new sap.ui.core.Title({
		text : panelDesc
	}));
	var view = sap.ui.view({

		viewName : viewName,
		type : sap.ui.core.mvc.ViewType.JS
	});
	panel.removeAllContent();
	panel.addContent(view);
	return panel;
}

function sendEmail(toAddressList, subject, body) {
	/*
	 * console.log("1"); var emailData = {}; emailData.key =
	 * '82SJl-N8dGrJ1W-kjVThVA'; emailData.message = {};
	 * emailData.message.from_email = 'varumugam@atachisystems.com';
	 * emailData.message.autotext = 'true';
	 * 
	 * emailData.message.subject = subject; emailData.message.html = body;
	 * emailData.message.to = []; if (toAddressList != null &&
	 * toAddressList.length > 0) { for (var index = 0; index <
	 * toAddressList.length; index++) { emailData.message['to'].push(new
	 * createToAdress( toAddressList[index])); }
	 * 
	 * console.log("2");
	 * 
	 * $.ajax({ type : "POST", url :
	 * "https://mandrillapp.com/api/1.0/messages/send.json", data : emailData
	 * }).done( function(response) { console.log("3"); var statusObj = {};
	 * statusObj.sentList = ""; statusObj.notSentList = ""; for (var index = 0;
	 * index < response.length; index++) { if (response[index].status == "Sent") {
	 * statusObj.sentStatus = response[index].status; statusObj.sentList =
	 * statusObj.sentList + response[index].email + ";"; console.log("4"); }
	 * else { statusObj.notSentList = statusObj.notSentList +
	 * response[index].email + ";"; }
	 * 
	 * console.log("Message Sent to " + response[index].email + "and status is " +
	 * response[index].status); } return statusObj; }); } else {
	 * console.log("5"); var statusObj = {}; statusObj.sentList = "";
	 * statusObj.notSentList = ""; statusObj.sentStatus = "NotSent";
	 * 
	 * return statusObj; }
	 */

	/*console.log("1");
	var emailData = {};

	emailData.Subject = subject;
	emailData.Body = body;
	var toAddress = [];
	if (toAddressList != null && toAddressList.length > 0) {
		for (var index = 0; index < toAddressList.length; index++) {
			toAddress[index] = new createToAdress(toAddressList[index]);

		}
		emailData.ToAddress = toAddress;
		console.log("2 ");
		
		
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/login/SMTPService.xsjs",

			contentType : "application/json",
			data : JSON.stringify(emailData),
			dataType : "json",

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {

				console.log("SMTPService success=", data);
				var statusObj = {};

				statusObj.sentStatus = "Sent";
				statusObj.sentList = toAddressList;
				statusObj.notSentList = "";

				return statusObj;
			},
		});*/
	function addURLParams(url, paranName, paramValue) {
		url = url + paranName + '=' + paramValue + '&';

		return url;
	}
	
	
	var toAddress = [];
	if (toAddressList != null && toAddressList.length > 0) {
		
		
		var aUrl1 = 'https://sendemailmoduleb58cb6644.us1.hana.ondemand.com/SendEmailModule/Mail?';
		
		aUrl1 = addURLParams(aUrl1, 'fromaddress',
				"ngimes@atachisystems.com");
		aUrl1 = addURLParams(aUrl1, 'mailtext',
				body);
		aUrl1 = addURLParams(aUrl1, 'subjecttext',
				subject);
		aUrl1 = addURLParams(aUrl1, 'toaddress',
				toAddressList);
		
		$.ajax({
			url : aUrl1,
			method : 'POST',

			success : function(myTxt) {
				console.log(myTxt);
				var statusObj = {};

				statusObj.sentStatus = "Sent";
				statusObj.sentList = toAddressList;
				statusObj.notSentList = "";

				return statusObj;
			},
			error : function(jqXHR, textStatus, errorThrown) {
				if (jqXHR.responseText == undefined) {
					console.log('undefined value from server');
				} else {

					console.log(jqXHR.responseText);
				}
			}
		});

	} else {
		console.log("5");
		var statusObj = {};
		statusObj.sentList = "";
		statusObj.notSentList = "";
		statusObj.sentStatus = "NotSent";

		return statusObj;
	}
}

function createToAdress(toAddress) {

	this.address = toAddress;

	/*
	 * this.email = toAddress; this.type = "to";
	 */

}

function checkAndCreateNCRLog(dcsName, attributeName, currentValue, lowVal,
		upVal) {

	if (ACTIVE_CONFIGURATION_OBJ != null && ACTIVE_CONFIGURATION_OBJ.NCR) {

		/*
		 * $.get(capaService + "/" +
		 * "getNCRObjectsView(objTypeParam='DataCollectionSet')", function(
		 * data) {
		 */
		var inputData = {};
		inputData.EntityName = "Rule";
		inputData.Condition = [ {
			ColumnName : "Category",
			Value : "NCR"
		} ];
		inputData.Projection = {
			RuleName : true

		};

		$
				.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

					contentType : "application/json",
					data : JSON.stringify(inputData),
					dataType : "json",

				success : function(data) {
						if (data != null && data.length > 0) {
							var ruleList = [];
							for (var index = 0; index < data.length; index++) {
								ruleList[index] = data[index].RuleName;
							}

							if (ruleList.length > 0) {
								var viewData = {};
								viewData.EntityName = "ConfigurationValues";
								viewData.Match = {
									ConfigurationAttribute : {
										AttributeType : "DataCollectionSet"
									}
								};
								viewData.Condition = [ {
									ColumnName : "EntityName",
									Value : ruleList
								} ];
								viewData.Projection = {
									EntityName : true,
									AttributeValues : true

								};

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewData),
											dataType : "json",

											success : function(dataList) {

												console.log("dataList11:-",
														dataList);
												var entityList = [];
												for (var i = 0; i < dataList.length; i++) {

													var dataListStr = dataList[i].AttributeValues;
													var entityNameStr = dataList[i].EntityName;
													var dataListArr = dataListStr
															.split(";");
													console.log(
															"dataListArr:-",
															dataListArr);

													if (dataListArr
															.indexOf(dcsName) != -1) {

														if (entityList
																.indexOf(entityNameStr) == -1) {
															entityList[entityList.length] = entityNameStr;
															console
																	.log("entityList element added="
																			+ entityNameStr
																			+ " Dcs Name="
																			+ dcsName);
														}

													}

												}
												console.log("Final Rule List="
														+ entityList);
												if(entityList.length>0)
												createNCRLogAndSendEmail(
														entityList, dcsName,
														attributeName,
														currentValue, lowVal,
														upVal);
												else
													console.log("Rules not available to send Notifications");
											},
										});
							}
						}
					},
				});
	}

}

function createNCRLogAndSendEmail(entityList, dcsName, attributeName,
		currentValue, lowVal, upVal) {

	var emailListData = {};
	emailListData.rulesParam = entityList;

	var viewData = {};
	viewData.EntityName = "ConfigurationValues";
	viewData.Match = {
		ConfigurationAttribute : {
			AttributeType : "Email"
		}
	};
	viewData.Condition = [ {
		ColumnName : "EntityName",
		Value : entityList
	} ];
	viewData.Projection = {
		EntityName : true,
		AttributeValues : true

	};

	$
			.ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",

				success : function(emailList) {

					console.log("emailList List", emailList);

					// var emailList = toAddressList.results;
					var toAddressList = [];
					for (var indexEmail = 0; indexEmail < emailList.length; indexEmail++) {
						var emailListStr = emailList[indexEmail].AttributeValues;
						var emailListArr = emailListStr.split(";");
						for (var indexEmailList = 0; indexEmailList < emailListArr.length; indexEmailList++) {
							console.log("indexEmailList:-", indexEmailList);
							if (emailListArr[indexEmailList] != ""
									&& toAddressList
											.indexOf(emailListArr[indexEmailList]))
								if (toAddressList
										.indexOf(emailListArr[indexEmailList]) == -1) {
									toAddressList[toAddressList.length] = emailListArr[indexEmailList];
								}
						}
					}

					console.log("Email List=" + toAddressList);
					var subject = "NCR Alert From NGIMES and DCS Name is "
							+ dcsName;
					var body = "Hi Team,\n\n" + attributeName + " value "
							+ currentValue
							+ " was not within the specified limit from "
							+ lowVal + " to " + upVal
							+ ".\n\n Thanks\n NGIMES TEAM";
					var note = attributeName + " value " + currentValue
							+ " was not within the specified limit from "
							+ lowVal + " to " + upVal + ".";
					var createNCRLogData = {};
					var data = {};
					data.NotifiedTo = toAddressList.toString();
					data.Notification = note;
					data.Status = "OPEN";
					if (toAddressList.toString() != null
							&& toAddressList.toString().trim() != "")
						data.NotificationSent = "TRUE";
					else
						data.NotificationSent = "FALSE";
					createNCRLogData.ContextKeyData = {
						ContextId : CONTEXT_OBJECT.ContextId
					};
					createNCRLogData.DcsName = dcsName;
					createNCRLogData.UnitKeyData = {
						"UnitKey" : SHOPFLOOR_DCS_UNIT_KEY
					};

					createNCRLogData.JSONEntityData = data;
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateNCRLog.xsjs",

								contentType : "application/json",
								data : JSON.stringify(createNCRLogData),
								dataType : "json",

								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
									console.log(data);
									sendEmail(toAddressList, subject, body);

								}
							});

				}
			});

}

function addURLParams(url, paranName, paramValue) {
	url = url + paranName + '=' + paramValue + '&';

	return url;
}