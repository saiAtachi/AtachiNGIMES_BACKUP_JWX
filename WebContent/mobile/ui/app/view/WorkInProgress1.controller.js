sap.ui.controller("app.view.WorkInProgress1", {
		createMyChart: function(oModel) 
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
		                	   column : "Status", column : "Current Operation Name"
		                   }),
		                   series : new sap.makit.Series({ 
		                      column : "UnitCount" }),
		                      
		                   values : [new sap.makit.Value({
		                            expression : "UnitCount",
		                            format : "number"
		                   })]
		         });
		         oChart.addColumn(new sap.makit.Column({name:"Status", value:"{Status}"}));
		         oChart.addColumn(new sap.makit.Column({name:"Current Operation Name", value:"{CurrentOperationName}"}));
		         oChart.addColumn(new sap.makit.Column({name:"UnitCount", value:"{UnitCount}",type:"number"}));
		         oChart.setModel(model);
		         oChart.bindRows("/");

		         return oChart;

		}

		});