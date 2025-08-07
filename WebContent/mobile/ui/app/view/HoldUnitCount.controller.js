sap.ui.controller("app.view.HoldUnitCount", {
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
		                   category : new sap.makit.Category({ column : "ProductionLine Name",displayName : "ProductionLine Name" }),
		                      
		                   values : [new sap.makit.Value({
		                            expression : "No.ofUnits",
		                            displayName : "No.ofUnits"
		                   })]
		         });
		         oChart.addColumn(new sap.makit.Column({name:"ProductionLine Name", value:"{ProductionLineName}"}));
		         oChart.addColumn(new sap.makit.Column({name:"No.ofUnits", value:"{UnitCount}"}));
		         oChart.setModel(model);
		         oChart.bindRows("/");

		         return oChart;

		}

		});