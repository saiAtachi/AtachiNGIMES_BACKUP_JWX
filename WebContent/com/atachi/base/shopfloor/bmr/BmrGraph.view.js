sap.ui.jsview("com.atachi.base.shopfloor.bmr.BmrGraph", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     * 
     */
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.BmrGraph";
    },
    createContent: function(oController) {
        var dcsNameComboTemplate = null;
        var protocol = '';
        var parts = (document.URL.substring()).split("://");
        if (parts.length == 2) {
            protocol = parts[0] + "://";
            rest = parts[1].split("/");
        } else {
            protocol = "";
            rest = parts[0].split("/");
        }
        xsOdataService = protocol + rest[0] + "/" + schemaPackName + "";
        // Main Layout
        // create a MatrixLayout with defined rows and cells
        var oLayout = null;
        oLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            columns: 1,
            width: '100%'
        });
        oLayout.addStyleClass("layoutBorder");
        var panelChart = new sap.ui.commons.Panel({
            showCollapseIcon: false,
            title: null
        });
        panelChart.destroyTitle();
        oLayout.createRow(panelChart);
        var panelChart1 = new sap.ui.commons.Panel({
            showCollapseIcon: false,
            title: null
        });
        panelChart1.destroyTitle();
        oLayout.createRow(panelChart1);
        plotSPCCHART();
        return oLayout;
        //This function is to plot the SPC chart
        function plotSPCCHART() {
            console.log("sample", DcsName1);
            var selectedDCS = DcsName1;
            // DCS DATA START
            // create a MatrixLayout with defined rows and cells
            var oLayoutPanel = null;
            oLayoutPanel = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                columns: 1,
                width: '100%'
            });
            oLayoutPanel.addStyleClass("layoutBorder");
            var oLayoutPanel1 = null;
            oLayoutPanel1 = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                columns: 1,
                width: '100%'
            });
            oLayoutPanel1.addStyleClass("layoutBorder");
            var attributeName = null;
            var upperLimit = null;
            var lowerLimit = null;
            $.get(xsOdataService + "/SPCDCSNAME.xsodata/DCSNAMEParameters(DCSNAME='" + selectedDCS + "')/Results?$format=json", function(data1) {
                returnValue1 = data1;
                console.log("Axis", data1.d.results);
                for (var index = 0; data1.d.results.length > index; index++) {
                    attributeName = data1.d.results[index].AttributeName;
                    upperLimit = data1.d.results[index].UpperLimit;
                    lowerLimit = data1.d.results[index].LowerLimit;
                    //attributeName=data1.d.results[index].AttributeName;
                    oLayoutPanel.createRow(creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, 'LHS'));
                    oLayoutPanel1.createRow(creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, 'RHS'));
                }
                panelChart.removeAllContent();
                panelChart.addContent(oLayoutPanel);
                panelChart1.removeAllContent();
                panelChart1.addContent(oLayoutPanel1);
            }, "json");
        } //Plot END
        function creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit, axis) {
            // DCS DATA END
            var oModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = selectedDCS;
            viewData.Axis = axis;
            viewData.Cmd = "GETALL";
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/AddOrRemoveDCSDataService.xsjs",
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
                        data[index]["Upper_Limit"] = upperLimit;
                        data[index]["Lower_Limit"] = lowerLimit;
                    }
                    console.log("now", data);
                    oModel.setData({
                        businessData: data
                    });
                }
            });
            // A Dataset defines how the model data is mapped to the chart 
            var oDataset = new sap.viz.ui5.data.FlattenedDataset({
                // a Bar Chart requires exactly one dimension (x-axis) 
                dimensions: [{
                        axis: 1, // must be one for the x-axis, 2 for y-axis
                        name: 'Serial',
                        value: '{SerialNumber}'
                    }
                    /*,  
                                    { axis : 2, 
                                      name : 'Upper_Limit',
                                      value : "{Upper_Limit}" 
                                     } */
                ],
                // it can show multiple measures, each results in a new set of bars in a new color 
                measures: [
                    // measure 1
                    {
                        name: attributeName, // 'name' is used as label in the Legend 
                        value: "{" + attributeName + "}" // 'value' defines the binding for the displayed value   
                    }, {
                        name: 'Lower_Limit',
                        value: '{Lower_Limit}'
                    }, {
                        name: 'Upper_Limit',
                        value: '{Upper_Limit}'
                    }
                ],
                // 'data' is used to bind the whole data collection that is to be displayed in the chart 
                data: {
                    path: "/businessData"
                }
            });
            // create a Bar chart
            // you also might use Combination, Line, StackedColumn100, StackedColumn or Column
            // for Donut and Pie please remove one of the two measures in the above Dataset.  
            oLineSPCChart = new sap.viz.ui5.Line({
                width: "100%",
                height: "300px",
                plotArea: {
                    //'colorPalette' : d3.scale.category20().range()
                },
                xAxis: {
                    maxSizeRatio: 0.2
                },
                yAxis: {
                    scale: {
                        fixedRange: true,
                        minValue: 5.8000,
                        maxValue: 6.2000
                    }
                },
                toolTip: {
                    postRender: function(tooltipDomNode) {
                        var measureLabel = tooltipDomNode.selectAll('.v-body-measure-label');
                        var measureValue = tooltipDomNode.selectAll('.v-body-measure-value');
                        var dimensionLabel = tooltipDomNode.selectAll('.v-body-dimension-label');
                        var dimensionValue = tooltipDomNode.selectAll('.v-body-dimension-value');
                        console.log("MeasureLabel--" + measureValue);
                        console.log("MeasureLabel--" + dimensionValue);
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
                    text: selectedDCS + "[ " + attributeName + "]" + "(" + axis + ")"
                },
                dataset: oDataset
            });
            // attach the model to the chart and display it
            oLineSPCChart.setModel(oModel);
            oLineSPCChart.addStyleClass("chartBackground");
            return oLineSPCChart;
        }
    }
});