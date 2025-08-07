sap.ui.controller("app.view.Throughput", {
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
		                   category : new sap.makit.Category({
		                	   column : "ProductionLine", displayName : "Production Line Name"
		                   }),
		                   series : new sap.makit.Series({
		           			column : "UnitCount",
		           			displayName : "UnitCount"
		           		}),
		                   values : [new sap.makit.Value({
		                            expression : "Avg.ProcessingTime",
		                            displayName : "Avg.ProcessingTime"
		                   })
		                   
		                   ]
		         });
		         oChart.addColumn(new sap.makit.Column({name:"ProductionLine", value:"{ProductionLine}"}));
		         oChart.addColumn(new sap.makit.Column({name:"UnitCount", value:"{UnitCount}"}));
		         oChart.addColumn(new sap.makit.Column({name:"Avg.ProcessingTime", value:"{AVGProcessingTime}"}));
		         
		         oChart.setModel(model);
		         oChart.bindRows("/");

		         return oChart;

		}

		});