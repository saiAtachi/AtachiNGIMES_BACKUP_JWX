sap.ui.jsview("com.atachi.base.analytics.MoldMostExpensiveORFragileSection", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     *
     */
    getControllerName: function() {
        return "com.atachi.base.analytics.MoldMostExpensiveORFragileSection";
    },
    /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
     * Since the Controller is given to this method, its event handlers can be attached right away.
     * @memberOf capareports.Demo
     */
    createContent: function(oController) {
        var oLayout4 = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            height: "100%",
            width: "100%"
        });
        oLayout4.createRow(createWorkInProgressChart());
        return oLayout4;
        function createWorkInProgressChart() {
            //***********RuntimeUnitStatus start*************//
            var oModelRuntimeUnitStatus = new sap.ui.model.json.JSONModel();
            $.get(xsOdataService + "/MOLDMOSTEXPENSIVESECTION.xsodata/MOLDMOSTEXPENSIVESECTION?$format=json", function(data) {
                var returnValue = data.d.results;
                oModelRuntimeUnitStatus.setData({
                    businessDataRuntimeUnitStatus: returnValue
                });
            }, "json");
            var oDatasetRuntimeUnitStatus = new sap.viz.ui5.data.FlattenedDataset({
                dimensions: [{
                    axis: 1, // must be one for the x-axis, 2 for y-axis
                    name: 'Status',
                    value: "{Status}"
                }, {
                    axis: 2, // must be one for the x-axis, 2 for y-axis
                    name: 'Current Operation Name',
                    value: "{CurrentOperationName}"
                }],
                measures: [
                    // measure 1
                    {
                        name: 'UnitCount', // 'name' is used as label in the Legend 
                        value: '{UnitCount}' // 'value' defines the binding for the displayed value   
                    }
                ],
                data: {
                    path: "/businessDataRuntimeUnitStatus"
                }
            });
            var oColumnChartRuntimeUnitStatus = new sap.viz.ui5.Column({
                width: "100%",
                height: "400px",
                plotArea: {
                },
                title: {
                    visible: true,
                    text: 'Mold Most Expensive/Fragile Section'
                },
                dataset: oDatasetRuntimeUnitStatus
            });
            oColumnChartRuntimeUnitStatus.setModel(oModelRuntimeUnitStatus);
            oColumnChartRuntimeUnitStatus.addStyleClass("chartBorder");
            //**********************Defects per operation END*********************///
            return oColumnChartRuntimeUnitStatus;
        }
    }
});