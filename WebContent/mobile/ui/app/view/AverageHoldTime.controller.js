sap.ui.controller("app.view.AverageHoldTime", {
		/*createMyChart: function(oModel) 
		{
		 
		    var model = new sap.ui.model.json.JSONModel();
		    model.setData(oModel);
		    
		         var oChart = new sap.makit.Chart({
		                   width : "100%",
		                   height: "79%",
		                   type : sap.makit.ChartType.Column,
		                   showRangeSelector : false,
		                   showTotalValue : true,
		                   valueAxis: new sap.makit.ValueAxis({}),
		                   categoryAxis: new sap.makit.CategoryAxis({}),
		                   category : new sap.makit.Category({
		                            column : "ProductionLine Name"
		                   }),
		                   values : [new sap.makit.Value({
		                            expression : "AVGHoldData",
		                            format : "number",displayName : "Avg. Hold Time"
		                   })]
		         });
		         oChart.addColumn(new sap.makit.Column({name:"ProductionLine Name", value:"{ProductionLineName}"}));
		         oChart.addColumn(new sap.makit.Column({name:"Avg. Hold Time", value:"{AVGHoldData}",type:"number"}));
		         oChart.setModel(model);
		         oChart.bindRows("/");

		         return oChart;

		}
*/
		});