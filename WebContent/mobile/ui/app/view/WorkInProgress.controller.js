sap.ui.controller("app.view.WorkInProgress", {
	createMyChart: function(oModel) 
	{

		var model = new sap.ui.model.json.JSONModel();
		model.setData(oModel);
		var oChart = new sap.makit.Chart({
			width : "100%",
			height: "70%",
			type : sap.makit.ChartType.Column,
			showRangeSelector : false,
			showTableView : false,
			showTotalValue : true,
			lineThickness : 2,
			valueAxis: new sap.makit.ValueAxis({showPrimaryLine : true}),
			categoryAxis: new sap.makit.CategoryAxis({displayLastLabel:true}),
			categoryRegions  : new sap.makit.Category({
				column : "Status",displayName : "Status"
			}),
			series : new sap.makit.Series({
				column : "CurrentOperationName",
				displayName : "Current Operation Name"
			}),
			values : [new sap.makit.Value({
				expression : "UnitCount",
				displayName : "UnitCount"
			})]
		});
		oChart.addColumn(new sap.makit.Column({name:"Status", value:"{Status}"}));
		oChart.addColumn(new sap.makit.Column({name:"CurrentOperationName", value:"{CurrentOperationName}"}));
		oChart.addColumn(new sap.makit.Column({name:"UnitCount", value:"{UnitCount}"}));
		oChart.setModel(model);
		oChart.bindRows("/");

		return oChart;

	}

});