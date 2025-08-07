var responseBody = "";

function checkAndCreateNCRLog(dcsName, attributeName, currentValue, lowVal,upVal) {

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

		$.ajax({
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
												createNCRLogAndSendEmail(entityList, dcsName,attributeName,currentValue, lowVal,upVal);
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
function createNCRLogAndSendEmail(entityList, dcsName, attributeName,currentValue, lowVal, upVal) {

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
					if (toAddressList.toString() != null && toAddressList.toString().trim() != "")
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
					$.ajax({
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


$.import("sap.hana.xs.libs.dbutils", "xsds");

var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

//var KepwareObject 	= XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.KepwareData",{},{$schemaName : "AtachiNGIMES"});

try {
	var body = $.request.body;
	var viewData = JSON.parse(body.asString());
	
	var tempVar = viewData.value1;
	

if(tempVar>1600){
		
		// NCR Changes -- start
		
		
		//var oJSONEntityData = viewData.JSONEntityData;
		
		var oJSONEntityData = {};
		
		oJSONEntityData.Status = "OPEN";
		
		oJSONEntityData.NotifiedTo = "kishore@atachisystems.com";
		oJSONEntityData.Notification = "AttributeName NodeData value "+tempVar+" was not within the specified limit from 1500 to 1600.";
		oJSONEntityData.Status = "OPEN";
		oJSONEntityData.NotificationSent = "TRUE";
		oJSONEntityData.NotificationSent = "FALSE";
		
		
		var unitKey = parseInt('10,000,002');
		var contextKey = parseInt('10,000,000');
		var dcsName = "FurnaceTemparature";

		var NCRLog = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.NCRLog", {
			SequenceId : {
				$key : "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::NCRLogId\""
			}
		});

		var ContextObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Context",{}, 
				{
					$schemaName : "AtachiNGIMES"
				});

		var UnitObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Unit", {}, {
			$schemaName : "AtachiNGIMES"
		});

		var DCSObject = XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.DataCollectionSet", {}, 
				{
					$schemaName : "AtachiNGIMES"
				});
		if (oJSONEntityData.Status==="OPEN") {

			
			//var unitObj = UnitObject.$find(parseInt('10000018'));
			//var contextObj = ContextObject.$find(contextKey);
			var unitObj = UnitObject.$get({
				UnitKey: parseInt('10000002')
			});
			var contextObj = ContextObject.$get({
				ContextId: parseInt('10000000')
			});
			var dcsObj = DCSObject.$get({
				DcsName : dcsName
			});


				if (unitObj !== null && contextObj !== null) {

					responseBody =responseBody+ 'Enterd ' + dcsName;
					
					oJSONEntityData.OpenedAt = new Date();
					var logObj = new NCRLog(oJSONEntityData);
					logObj.UnitObj = unitObj;
					logObj.OpenedContextObj = contextObj;
					logObj.DCSObj = dcsObj;
					logObj.$save();
					responseBody = 'NCR Log Created for DCS ' + dcsName;

				} else {
					responseBody = 'Either Unit =' + unitKeyParam + 'Context ='+ contextIdParam + 'is null';
				}
			
			//$.response.status = $.net.http.CREATED;
			//$.response.setBody(JSON.stringify(responseBody));

		} /*else {
			
			var contextCloseObj = ContextObject.$find(contextKey);
			if ( contextCloseObj !== null) {
			var ncrCloseObj = NCRLog.$get({
				SequenceId : oJSONEntityData.SequenceIdValue
			});
			ncrCloseObj.ClosedAt=new Date();
			ncrCloseObj.ClosedContextObj = contextCloseObj;
			ncrCloseObj.Status=oJSONEntityData.Status;
			ncrCloseObj.$save();
			responseBody = 'NCR Closed Successfully.';
			} else {
				responseBody = 'Context Object not found for '
						+ contextIdParam ;
			}
			$.response.status = $.net.http.CREATED;
			$.response.setBody(JSON.stringify(responseBody));
			
		}*/
		
		
		
		// NCR Changes -- end
	}

	// Inserting data into FurnesTempValue - end
		
	var ReportProblemInserAttachObj = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.FurnesTempValue",{SerialNumber : {$key : "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::ReportProblemTempAttachments\""}});
	var attachInsertObject ={};
	attachInsertObject.Value1 = tempVar;
	/*attachInsertObject.FileName = jsonObj.FileName;
	attachInsertObject.FileType = jsonObj.FileType;
	attachInsertObject.SessionUserId = jsonObj.sessinUsrId;*/
	var newHistoryEntity = new ReportProblemInserAttachObj(attachInsertObject);
	newHistoryEntity.$save();
	 
	$.response.status = $.net.http.CREATED;
	 
	 if (tempVar > 1600) {
		//checkAndCreateNCRLog("KepwareData","NodeData",tempVar,1500,1600);
		responseBody =responseBody+JSON.stringify("Above 1600. tempVar is: "+tempVar);
		//data.NodeData = tempVar;
	 }else{
		 responseBody =responseBody+JSON.stringify("below 1600. tempVar is: "+tempVar);
	 }
	 $.response.setBody(responseBody);

	 // Inserting data into FurnesTempValue - Start
	/*
	 
		 
	var EntityObject 	= XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.FurnesTempValue",{},{$schemaName : "AtachiNGIMES"});
	var AttachDeleteObject 	= XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.TempAttachments",{},{$schemaName : "AtachiNGIMES"});
	
	//var DcsEntityObject= XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.DataCollectionSetAttribute");

    var val1 = viewData.value1;
    var val2 = viewData.value2;
    var val3 = viewData.value3;
    var val4 = viewData.value4;
    
    
    var KepwareInsertObject ={};
    
    KepwareInsertObject.TrackTime = new Date();
    KepwareInsertObject.Value1 = val1;
    KepwareInsertObject.Value2 = val2;
    KepwareInsertObject.Value3 = val3;
    KepwareInsertObject.Value4 = val4;
	
	
	var newHistoryEntity = new KepwareObject(KepwareInsertObject);
	
	newHistoryEntity.$save();
	
	// NCR Changes -- start
	
	
	//var oJSONEntityData = viewData.JSONEntityData;
	var oJSONEntityData = {};
	
	oJSONEntityData.Status = "OPEN";
	
	oJSONEntityData.NotifiedTo = "kishore@atachisystems.com";
	oJSONEntityData.Notification = "AttributeName NodeData value "+tempVar+" was not within the specified limit from 0 to 200.";
	oJSONEntityData.Status = "OPEN";
	oJSONEntityData.NotificationSent = "TRUE";
	oJSONEntityData.NotificationSent = "FALSE";
	
	
	var unitKey = parseInt('10000018');
	var contextKey = parseInt('10000053');
	//var dcsName = viewData.DcsName;

	var NCRLog = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.NCRLog", {
		SequenceId : {
			$key : "\"AtachiNGIMES\".\"AtachiNGIMES.sequence::NCRLogId\""
		}
	});

	var ContextObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Context",{}, 
			{
				$schemaName : "AtachiNGIMES"
			});

	var UnitObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES.Unit", {}, {
		$schemaName : "AtachiNGIMES"
	});

	var DCSObject = XSDS.$importEntity("AtachiNGIMES","CDSAtachiNGIMES.DataCollectionSet", {}, 
			{
				$schemaName : "AtachiNGIMES"
			});
	if (oJSONEntityData.Status==="OPEN") {

		
		var unitObj = UnitObject.$find(unitKey);
		var contextObj = ContextObject.$find(contextKey);
		var dcsObj = DCSObject.$get({
			DcsName : dcsName
		});


			if (unitObj !== null && contextObj !== null) {

				oJSONEntityData.OpenedAt = new Date();
				var logObj = new NCRLog(oJSONEntityData);
				logObj.UnitObj = unitObj;
				logObj.OpenedContextObj = contextObj;
				logObj.DCSObj = dcsObj;
				logObj.$save();
				responseBody = 'NCR Log Created for DCS ' + dcsName;

			} else {
				responseBody = 'Either Unit =' + unitKeyParam + 'Context ='
						+ contextIdParam + 'is null';
			}
		
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify(responseBody));

	} else {
		
		var contextCloseObj = ContextObject.$find(contextKey);
		if ( contextCloseObj !== null) {
		var ncrCloseObj = NCRLog.$get({
			SequenceId : oJSONEntityData.SequenceIdValue
		});
		ncrCloseObj.ClosedAt=new Date();
		ncrCloseObj.ClosedContextObj = contextCloseObj;
		ncrCloseObj.Status=oJSONEntityData.Status;
		ncrCloseObj.$save();
		responseBody = 'NCR Closed Successfully.';
		} else {
			responseBody = 'Context Object not found for '
					+ contextIdParam ;
		}
		$.response.status = $.net.http.CREATED;
		$.response.setBody(JSON.stringify(responseBody));
		
	}
	
	
	// NCR Changes -- end
	//commenting now
	var data={};
	data.OperationName = 'Stage1Opr2';
	data.EquipmentName = 'Reactor1';
	//data.EData = parseInt(viewData.value1);
	
	if (tempVar <= 0 && tempVar >= 200) {
		checkAndCreateNCRLog(dcsName,"NodeData",tempVar,0,200);
		data.NodeData = tempVar;
	}else{
		data.NodeData = tempVar;
	}
	
	
	data.TrackTime  = new Date();
	data.UnitKey = parseInt('10000018');
	data.DataCollectedTime = new Date();
	
	if (EntityObject !== undefined && EntityObject !== null) {
		
		var oData = EntityObject.$query().$aggregate().$addFields({
		    maxSerialNumber: EntityObject.SerialNumber.$max()
		}).$execute();
		if (oData !== null && oData.length > 0) {
			var nextSerialNumber = oData[0].maxSerialNumber + 1;
			data.SerialNumber = nextSerialNumber;
		} else {
			data.SerialNumber = 0;
		}
		
		var oEntity = new EntityObject(data);
		
		oEntity.$save();
		//commenting now end
		$.response.status = $.net.http.CREATED;
		responseBody=responseBody+'Data inserting into table KEPWareData of Kshatriya Pharma is success.';
		
		$.response.setBody(JSON.stringify(responseBody));
	}
*/} catch (exception) {
	responseBody = responseBody + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

} finally {

}

