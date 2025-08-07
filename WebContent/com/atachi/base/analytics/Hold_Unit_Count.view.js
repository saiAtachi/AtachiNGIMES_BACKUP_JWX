sap.ui.jsview("com.atachi.base.analytics.Hold_Unit_Count", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     *
     */
    getControllerName: function() {
        return "com.atachi.base.analytics.Hold_Unit_Count";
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
        var selectedTime = 1;
        var oLayout4 = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            height: "100%",
            width: "100%"
        });
        oLayout4.createRow(createHoldUnitCountChart());
        return oLayout4;

        function createHoldUnitCountChart() {
            var oModelAHTUnitChart = new sap.ui.model.json.JSONModel();
            $.get(xsOdataService + "/AVERAGEHOLDTIME.xsodata/AVGHOLDTIMEParameters(TIMEX=" + selectedTime + ")/Results?$format=json", function(data) {
                var returnValue = data.d.results;
                oModelAHTUnitChart.setData({
                    oModelAHTUnitChart: returnValue
                });
            }, "json");
            var oDatasetAHTUnit = new sap.viz.ui5.data.FlattenedDataset({
                dimensions: [{
                    axis: 1, // must be one for the x-axis, 2 for y-axis
                    name: 'ProductionLine Name',
                    value: "{ProductionLineName}"
                }],
                measures: [
                    {
                        name: 'No. of Units',
                        value: "{UnitCount}"
                    }
                ],
                data: {
                    path: "/oModelAHTUnitChart"
                }
            });
            var oColumnChartAHTUnit = new sap.viz.ui5.Column({
                width: "100%",
                height: "400px",
                plotArea: {
                },
                toolTip: {
                    postRender: function(tooltipDomNode) {
                        var measureLabel = tooltipDomNode.selectAll('.v-body-measure-label');
                        var measureValue = tooltipDomNode.selectAll('.v-body-measure-value');
                        var dimensionLabel = tooltipDomNode.selectAll('.v-body-dimension-label');
                        var dimensionValue = tooltipDomNode.selectAll('.v-body-dimension-value');
                        tooltipDomNode.append('div').text(measureLabel.text() + " : " + measureValue.text()).style({
                            'font-weight': 'bold'
                        });
                        measureLabel.remove();
                        measureValue.remove();
                        tooltipDomNode.append('div').text(dimensionLabel.text() + " : " + dimensionValue.text()).style({
                            'font-weight': 'bold'
                        });
                        dimensionLabel.remove();
                        dimensionValue.remove();
                    }
                },
                title: {
                    visible: true,
                    text: 'No. of Units Hold Per Production Line'
                },
                dataset: oDatasetAHTUnit
            });
            oColumnChartAHTUnit.setModel(oModelAHTUnitChart);
            return oColumnChartAHTUnit;
        }
    }
});