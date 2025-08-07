sap.ui.controller("com.atachi.base.shopfloor.Manufacturingorder",
		{
	getordervalue : function()
	   {
		 	var orderNumber = sap.ui.getCore().byId("workOrderTF").getValue();
		 	console.log("orderNumber",orderNumber);
			var aUrl1 = 'com/atachi/base/core/services/Manufacturingorder.xsjs?';
			var oResult = sap.ui.getCore().byId("serverResponseTV");		
			
			var workorderStatusTable = sap.ui.getCore().byId("workorderTable");
			
			workorderDetailsModel=new sap.ui.model.json.JSONModel();
			
			aUrl1 = addURLParams(aUrl1, 'cmd', 'getordervalue');
			aUrl1 = addURLParams(aUrl1, 'orderNumber', orderNumber);
			
			$.ajax({
				url : aUrl1,
				method : 'GET',
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
					if (myTxt == undefined) {
						oResult.setText('undefined value from server');
					} else {
						console.log("return value",myTxt);
						workorderDetailsModel.setData({contextRows:myTxt});
						workorderStatusTable.setModel(workorderDetailsModel);
						workorderStatusTable.bindRows("/contextRows/entries");
						console.log("workorderDetailsModel",workorderDetailsModel);
												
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