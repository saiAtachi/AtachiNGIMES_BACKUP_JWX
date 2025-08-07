sap.ui.controller("app.view.defectsDistributionPerProductionLine", {
	/*	createMyChart: function(oModel) 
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
		                   valueBubble : new sap.makit.ValueBubble({
                               style: sap.makit.ValueBubbleStyle.Top,
                               showCategoryText: true
                  }),
		                   category : new sap.makit.Category({
		                	   column : "ProductionLine Name", column : "DefectCode"
		                   }),
		                      
		                   values : [new sap.makit.Value({
		                            expression : "Defects",
		                            format : "number",displayName : "Defects"
		                   })]
		         });
	                    
		         oChart.addColumn(new sap.makit.Column({name:"ProductionLine Name", value:"{ProductionLineName}"}));
		         oChart.addColumn(new sap.makit.Column({name:"DefectCode", value:"{DefectCode}"}));
		         oChart.addColumn(new sap.makit.Column({name:"Defects", value:"{Defects}",type:"number"}));
		         oChart.setModel(model);
		         oChart.bindRows("/");

		         return oChart;

		}
*/
		});