sap.ui.controller("com.atachi.base.designer.pdsQC.pds_modification", {

/**
* Called when a controller is instantiated and its View controls (if available) are already created.
* Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
* @memberOf com.atachi.base.designer.part_modification
*/
//	onInit: function() {
//
//	},

/**
* Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
* (NOT before the first rendering! onInit() is used for that one!).
* @memberOf com.atachi.base.designer.part_modification
*/
//	onBeforeRendering: function() {
//
//	},

/**
* Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
* This hook is the same one that SAPUI5 controls get after being rendered.
* @memberOf com.atachi.base.designer.part_modification
*/
//	onAfterRendering: function() {
//
//	},

/**
* Called when the Controller is destroyed. Use this one to free resources and finalize activities.
* @memberOf com.atachi.base.designer.part_modification
*/
//	onExit: function() {
//
//	}

	
	
	
createAttribute : function(Event)
	{
		
		var aUrl1 = 'com/atachi/base/core/services/pds.xsjs?';
		aUrl1 = addURLParams(aUrl1, 'cmd', 'addAttribute');
		console.log("aUrl1"+aUrl1);
		var oResult = sap.ui.getCore().byId("serverResponseTV");
		
		
		$.ajax({
			url : aUrl1,
			method : 'GET',

			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
				console.log("this is from in side if");
				if (myTxt == undefined) {
					oResult.setText('undefined value from server');
				} else {

					oResult.setText(myTxt);
					
				}
			},
			error : function(jqXHR, textStatus, errorThrown) {
				if (jqXHR.responseText == undefined) {
					oResult.setText('undefined value from server');
				} else {

					oResult.setText(jqXHR.responseText);
				}
			}
		});
				
		function addURLParams(url, paranName, paramValue) {
			url = url + paranName + '=' + paramValue + '&';

			return url;
			
			
		}
	},

	
	
getPdsAttribute : function(Event)
	
	{
		
			var aUrl2 = 'com/atachi/base/core/services/pds.xsjs?';
			var oResult = sap.ui.getCore().byId("serverResponseTV");		
			
			var pdsAttributeTable = sap.ui.getCore().byId("pdsAttributeDataTable");
			var pdsDetailsModel=new sap.ui.model.json.JSONModel();
			
			aUrl2 = addURLParams(aUrl2, 'cmd', 'getPdsAttribute');
			
			$.ajax({
				url : aUrl2,
				method : 'GET',
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
					if (myTxt == undefined) {
						oResult.setText('undefined value from server');
					} else {
						console.log("return value",myTxt);
						pdsDetailsModel.setData({pdsRows:myTxt});
						pdsAttributeTable.setModel(pdsDetailsModel);
						pdsAttributeTable.bindRows("/pdsRows/entries");
						
					}
				},
				error : function(jqXHR, textStatus, errorThrown) {
					if (jqXHR.responseText == undefined) {
						oResult.setText('undefined value from server');
					} else {
						
						oResult.setText(jqXHR.responseText);
					}
				}
			});

			function addURLParams(url, paranName, paramValue) {
				url = url + paranName + '=' + paramValue + '&';
				return url;
			}
		},
});
