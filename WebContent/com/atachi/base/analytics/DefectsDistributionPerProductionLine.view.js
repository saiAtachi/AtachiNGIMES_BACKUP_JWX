sap.ui.jsview("com.atachi.base.analytics.DefectsDistributionPerProductionLine", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     *
     */
    getControllerName: function() {
        return "com.atachi.base.analytics.DefectsDistributionPerProductionLine";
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
        var oLayout4 = new sap.ui.commons.layout.MatrixLayout({
            columns: 1,
            height: "100%",
            width: "100%"
        });
        var view = sap.ui.view({
            viewName: "com.atachi.base.analytics.ListBoxComponent",
            type: sap.ui.core.mvc.ViewType.JS
        });
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            width: '430px',
            height: '70px',
            layoutFixed: true,
            columns: 1
        });
        var plotButton = new sap.ui.commons.Button({
            text: "Plot",
            press: refreshLayout
        });

        function refreshLayout() {
            oLayout4.removeRow(1);
            oLayout4.createRow(createDefectsDistributionPerProductionLineChart());
        }
        var listBoxLayout1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            columns: 1
        });
        var oPanel = new sap.ui.commons.Panel({
            text: "Filters",
            width: "100%",
            columns: 1
        });
        listBoxLayout1.createRow(view);
        listBoxLayout1.createRow(plotButton);
        oPanel.addContent(listBoxLayout1);
        listBoxLayout.createRow(oPanel);
        var viewData = {};
        viewData.EntityName = "ProductionLine";
        viewData.Projection = {
            ProductionLineName: true
        };
        viewData.OrderBy = [{
            ColumnName: "ProductionLineName",
            Desc: false
        }];
        viewData.schemaName = schemaPackName;
        viewData.cdsName = cdsName;
        $.ajax({
            type: "POST",
            url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
            contentType: "application/json",
            data: JSON.stringify(viewData),
            dataType: "json",
            beforeSend: function(data) {
                sap.ui.core.BusyIndicator.show(0);
            },
            complete: function(data) {
                sap.ui.core.BusyIndicator.hide();
            },
            success: function(data) {
                for (var index = 0; data.length > index; index++) {
                    ANALYTICS_AVAIL_LISTBOX.addItem(new sap.ui.core.ListItem({
                        text: data[index].ProductionLineName
                    }));
                }
            },
            error: function(response) {
                console.log("Request Failed==>", response);
            }
        });
        oLayout4.createRow(listBoxLayout);
        oLayout4.createRow(createDefectsDistributionPerProductionLineChart());
        return oLayout4;
        function createDefectsDistributionPerProductionLineChart() {
            items = ANALYTICS_SELECTED_LISTBOX.getItems();
            var oModelDDPPL = new sap.ui.model.json.JSONModel();
            $.get(xsOdataService + "/DEFECT_DISTRIBUTION_PER_PRODUCTIONLINE.xsodata/DEFECT_DISTRIBUTION_PER_PRODUCTIONLINE?$format=json", function(data) {
                var returnValue = data.d.results;
                var returnValue1 = [];
                for (var index = 0; index < items.length; index++) {
                    for (var i = 0; i < returnValue.length; i++) {
                        if (returnValue[i].ProductionLineName == items[index].getText()) {
                            returnValue1.push(returnValue[i]);
                        }
                    }
                }
                oModelDDPPL.setData({
                    defectDistributionPerProductionLineData: returnValue1
                });
            }, "json");
            var oDatasetDDPPL = new sap.viz.ui5.data.FlattenedDataset({
                dimensions: [{
                    axis: 1, // must be one for the x-axis, 2 for y-axis
                    name: 'ProductionLine Name',
                    value: "{ProductionLineName}"
                }, {
                    axis: 2, // must be one for the x-axis, 2 for y-axis
                    name: 'DefectCode',
                    value: "{DefectCode}"
                }],
                measures: [
                    {
                        name: 'Defects', // 'name' is used as label in the Legend 
                        value: '{Defects}' // 'value' defines the binding for the displayed value   
                    }
                ],
                data: {
                    path: "/defectDistributionPerProductionLineData"
                }
            });
            var oColumnChartDDPPL = new sap.viz.ui5.Column({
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
                    text: 'Top Defect Count Per Production Line'
                },
                dataset: oDatasetDDPPL
            });
            oColumnChartDDPPL.setModel(oModelDDPPL);
            return oColumnChartDDPPL;
        }
    }
});