sap.ui.jsview("com.atachi.base.analytics.Average_Hold_Time", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     *
     */
    getControllerName: function() {
        return "com.atachi.base.analytics.Average_Hold_Time";
    },
    /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
     * Since the Controller is given to this method, its event handlers can be attached right away.
     * @memberOf capareports.Demo
     */
    createContent: function(oController) {
        var selectedTime = 1;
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
        var oLayoutAHT = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            height: "100%",
            width: "100%"
        });
        var panelChartAVG = new sap.ui.commons.Panel({
            showCollapseIcon: false,
            title: null
        });
        panelChartAVG.destroyTitle();
        var oPanel = new sap.ui.commons.Panel({
            title: null,
            width: '280px'
        });
        var oComboBoxTime = new sap.ui.commons.ComboBox({
            change: function() {
                var currentValue = this.getValue();
                if (currentValue == 'Seconds') {
                    selectedTime = 1;
                } else if (currentValue == 'Minutes') {
                    selectedTime = 60;
                } else if (currentValue == 'Hours') {
                    selectedTime = 3600;
                } else if (currentValue == 'Days') {
                    selectedTime = 86400;
                } else if (currentValue == 'Weeks') {
                    selectedTime = 604800;
                }
                panelChartAVG.removeAllContent();
                panelChartAVG.addContent(createAHTChart());
            }
        });
        var oItem = new sap.ui.core.ListItem();
        oItem.setText("Seconds");
        oComboBoxTime.addItem(oItem);
        oItem = new sap.ui.core.ListItem();
        oItem.setText("Minutes");
        oComboBoxTime.addItem(oItem);
        oItem = new sap.ui.core.ListItem();
        oItem.setText("Hours");
        oComboBoxTime.addItem(oItem);
        oItem = new sap.ui.core.ListItem();
        oItem.setText("Days");
        oComboBoxTime.addItem(oItem);
        oItem = new sap.ui.core.ListItem();
        oItem.setText("Weeks");
        oComboBoxTime.addItem(oItem);
        oItem = new sap.ui.core.ListItem();
        oItem.setText();
        oComboBoxTime.addItem(oItem);
        oComboBoxTime.setValue("Seconds");
        var oLabelTime = new sap.ui.commons.Label();
        oLabelTime.setText("Select Time Filter");
        oLabelTime.setDesign(sap.ui.commons.LabelDesign.Bold);
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '270px',
            columns: 2,
            widths: ['100px', '150px']
        });
        listBoxLayout.createRow(oLabelTime, oComboBoxTime);
        oPanel.addContent(listBoxLayout);
        oLayoutAHT.createRow(oPanel);
        panelChartAVG.addContent(createAHTChart());
        oLayoutAHT.createRow(panelChartAVG);
        return oLayoutAHT;

        function createAHTChart() {
            var oModelAHTChart = new sap.ui.model.json.JSONModel();
            $.get(xsOdataService + "/AVERAGEHOLDTIME.xsodata/AVGHOLDTIMEParameters(TIMEX=" + selectedTime + ")/Results?$format=json", function(data) {
                var returnValue = data.d.results;
                oModelAHTChart.setData({
                    dataAHTChart: returnValue
                });
            }, "json");
            var oDatasetAHT = new sap.viz.ui5.data.FlattenedDataset({
                dimensions: [{
                    axis: 1, // must be one for the x-axis, 2 for y-axis
                    name: 'ProductionLine Name',
                    value: "{ProductionLineName}"
                }],
                measures: [
                    {
                        name: 'Avg. Hold Time', // 'name' is used as label in the Legend 
                        value: '{AVGHoldData}' // 'value' defines the binding for the displayed value   
                    }
                ],
                data: {
                    path: "/dataAHTChart"
                }
            });
            var oColumnChartAHT = new sap.viz.ui5.Column({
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
                    text: 'Average Hold Time Per Production Line'
                },
                dataset: oDatasetAHT
            });
            oColumnChartAHT.setModel(oModelAHTChart);
            return oColumnChartAHT;
        }
    }
});