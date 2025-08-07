sap.ui.controller("problem.ProblemDetails", {

	/**
	* Called when a controller is instantiated and its View controls (if available) are already created.
	* Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
	* @memberOf reportproblem.login
	*/
//		onInit: function() {
	//
//		},

	/**
	* Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
	* (NOT before the first rendering! onInit() is used for that one!).
	* @memberOf reportproblem.login
	*/
//		onBeforeRendering: function() {
	//
//		},

	/**
	* Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
	* This hook is the same one that SAPUI5 controls get after being rendered.
	* @memberOf reportproblem.login
	*/
//		onAfterRendering: function() {
	//
//		},

	/**
	* Called when the Controller is destroyed. Use this one to free resources and finalize activities.
	* @memberOf reportproblem.login
	*/
//		onExit: function() {
	//
//		}
		
	//submitUpdate: function (problemDescriptionTF,problemDetailsTF, problemTypeDropDown, priorityDropDown,problemCommentsTF)
	submitUpdate: function (addcommts,tcktNum,prevCmmnts,prblmType,prirtyVal,status)
	{
		//console.log("Entered into submitUpdate.. ");
		var addComments = addcommts;
		var bttnClicked = 'updateProblem';
		var ticketNum = tcktNum;
		var prvCmnts = prevCmmnts;
		var returned = "returnedID";
		var prblmTpe = prblmType;
		var prirtyVl = prirtyVal
		var sttus = status;
		var updateUrl = '/'+schemaPackName+'/xsds/report_problem/InsertReportProblem.xsjs?';
		
		updateUrl = addURLParams(updateUrl, 'buttonClicked',bttnClicked);
		updateUrl = addURLParams(updateUrl, 'addComments',addComments);
		updateUrl = addURLParams(updateUrl, 'previousCmnts',prvCmnts);
		updateUrl = addURLParams(updateUrl, 'ticketNum',ticketNum);
		updateUrl = addURLParams(updateUrl, 'sessionUserId',sessionUserId);
		
		updateUrl = addURLParams(updateUrl, 'pType',prblmTpe);
		updateUrl = addURLParams(updateUrl, 'prirtyVal',prirtyVl);
		updateUrl = addURLParams(updateUrl, 'pSttus',sttus);
		updateUrl = addURLParams(updateUrl, 'schemaName',schemaPackName);
		updateUrl = addURLParams(updateUrl, 'cdsName',cdsName);
		console.log("Entered into submitUpdate..111112333 ");
		
		
		$.ajax({
			url : updateUrl,
			method : 'GET',

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
			complete : function(data) {sap.ui.core.BusyIndicator.hide();},
			async:false,
			success : function(response) {
				
				console.log("Entered into Success "+response);
				},
			error : function(jqXHR, textStatus,errorThrown) {
				if (jqXHR.responseText == undefined) {
					console.log('undefined value from server');
				} else {

					console.log(jqXHR.responseText);
				}
			}
		});
		
		return returned;
	},
deleteAttachment:function(){
	 
	var buttonClicked = 'DeleteAttachment';
	var reqFrom = 'updateForm';
	var oResult = sap.ui.getCore().byId("serverResponseTV");	
	var problemUrl = '/'+schemaPackName+'/xsds/report_problem/InsertReportProblem.xsjs?';
		
	problemUrl = addURLParams(problemUrl, 'slctdId', slctdId);
	problemUrl = addURLParams(problemUrl, 'buttonClicked',buttonClicked);
	problemUrl = addURLParams(problemUrl, 'reqFrom',reqFrom);
	problemUrl = addURLParams(problemUrl, 'schemaName',schemaPackName);
	problemUrl = addURLParams(problemUrl, 'cdsName',cdsName);
	
	$.ajax({
		url : problemUrl,
		method : 'GET',
		beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
		complete : function(data) {sap.ui.core.BusyIndicator.hide();},
		async:false,
		success : function(response) {
			
			//console.log("Entered into Success "+response);
			//mbox("Entered into Success.. ");
	
			if(response!=null && response!= undefined && response!='') {
				//console.log("response in delete: ",response);
				
			}else {
				return "No Value Returned";
			}
		},
		error : function(jqXHR, textStatus,errorThrown) {
			if (jqXHR.responseText == undefined) {
				oResult.setText('undefined value from server');
			} else {
	
				oResult.setText(jqXHR.responseText);
			}
		}
	});
 }
	});


	function addURLParams(url, paranName, paramValue) {
		url = url + paranName + '=' + paramValue + '&';

		return url;
	}