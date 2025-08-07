sap.ui.controller("app.view.test", {

/*	var oChart = new sap.makit.Chart({
        width : "100%",
        height: "79%",
        type : sap.makit.ChartType.Column,
        showRangeSelector : false,
        showTotalValue : true,
        valueAxis: new sap.makit.ValueAxis({}),
        categoryAxis: new sap.makit.CategoryAxis({}),
        category : new sap.makit.Category({
                 column : "type"
        }),
        values : [new sap.makit.Value({
                 expression : "tickets",
                 format : "number"
        })]
});
oChart.addColumn(new sap.makit.Column({name:"type", value:"{type}"}));
oChart.addColumn(new sap.makit.Column({name:"tickets", value:"{tickets}", type:"number"}));
oChart.setModel(model);
oChart.bindRows("/");

return oChart;*/
  

});

function getControls() {
    var vbox = new sap.m.FlexBox("analytics",{
            items: [
                    
                    testNumber = new sap.m.SearchField("testSearch",{width:'250px',placeholder:"Enter Unit Number"
                    }),
                    oChartj = new sap.makit.Chart({
                	    height: "80%",
                	    width: "100%",
                	    type : sap.makit.ChartType.Column,
                	    valueAxis: new sap.makit.ValueAxis({}),
                        categoryAxis: new sap.makit.CategoryAxis({}),
                	    category : new sap.makit.Category({ column : "yearCategory" }),
                	    series : new sap.makit.Series({ column : "productSeries" }),
                	    values : [new sap.makit.Value({ expression : "revenueValue", format : "currency" })]
                	})
                   
            ],
            direction:"Column",
            justifyContent: sap.m.FlexJustifyContent.Start,
            alignItems: sap.m.FlexAlignItems.Center
    });
    
    
    var testData = {
    	    mycollection : [
    	          { year : 2008, product : "Prod 1", revenue : 900000 },
    	        { year : 2008, product : "Prod 2", revenue : 700000 },
    	        { year : 2009, product : "Prod 1", revenue : 100000 },
    	        { year : 2009, product : "Prod 2", revenue : 900000 },
    	        { year : 2010, product : "Prod 1", revenue : 110000 },
    	        { year : 2010, product : "Prod 2", revenue : 120000 }
    	    ]
    	};

    	var jsonModel = new sap.ui.model.json.JSONModel();
    	jsonModel.setData(testData);
    	oChartj.addColumn(new sap.makit.Column({name:"yearCategory", value:"{year}"}));
    	oChartj.addColumn(new sap.makit.Column({name:"productSeries", value:"{product}"}));
    	oChartj.addColumn(new sap.makit.Column({name:"revenueValue", value:"{revenue}", type:"number"}));
    	oChartj.setModel(jsonModel);
    	oChartj.bindRows("/mycollection");
    
    return vbox;
		

	}