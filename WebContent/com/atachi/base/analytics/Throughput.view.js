sap.ui.jsview("com.atachi.base.analytics.Throughput", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     *
     */
    getControllerName: function() {
        return "com.atachi.base.analytics.Throughput";
    },
    /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
     * Since the Controller is given to this method, its event handlers can be attached right away.
     * @memberOf capareports.Demo
     */
    createContent: function(oController) {
        var protocol = '';
        var parts = (document.URL.substring()).split("://");
        if (parts.length == 2) {
            protocol = parts[0] + "://";
            rest = parts[1].split("/");
        } else {
            protocol = "";
            rest = parts[0].split("/");
        }
        xsOdataService = protocol + rest[0] + "/" + schemaPackName;
        var oLayout4 = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            height: "100%",
            width: "100%"
        });
        oLayout4.createRow(createThroughputChart());
        return oLayout4;
        
        function createThroughputChart() {
            var oModelThroughput = new sap.ui.model.json.JSONModel();
            $.get(xsOdataService + "/THROUGHPUT.xsodata/THROUGHPUT?$format=json", function(data) {
                var returnValue = data.d.results;
                oModelThroughput.setData({
                    throughputData: returnValue
                });
            }, "json");
            var oDatasetThroughput = new sap.viz.ui5.data.FlattenedDataset({
                dimensions: [{
                    axis: 1, // must be one for the x-axis, 2 for y-axis
                    name: 'ProductionLine Name',
                    value: "{ProductionLine}"
                }],
                measures: [
                    {
                        name: 'Avg. Processing Time', // 'name' is used as label in the Legend 
                        value: '{AVGProcessingTime}' // 'value' defines the binding for the displayed value   
                    }, {
                        name: 'No. of Units',
                        value: "{UnitCount}"
                    }
                ],
                data: {
                    path: "/throughputData"
                }
            });
            var oColumnChartThroughput = new sap.viz.ui5.Column({
                width: "100%",
                height: "590px",
                plotArea: {
                },
                title: {
                    visible: true,
                    text: 'Throughput Per Production Line'
                },
                dataset: oDatasetThroughput
            });
            oColumnChartThroughput.setModel(oModelThroughput);
            oColumnChartThroughput.addStyleClass("chartBorder");
            return oColumnChartThroughput;
        }
    }
});