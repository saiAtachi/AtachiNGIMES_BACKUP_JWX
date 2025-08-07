sap.ui.jsview("com.atachi.base.shopfloor.bmr.Statistical_Process_Control", {
    /** Specifies the Controller belonging to this View. 
     * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
     * 
     */
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmr.Statistical_Process_Control";
    },
    createContent: function(oController) {
        var dcsNameComboTemplate = null;
        var oComboBox4 = null;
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
        var rfl = new sap.ui.layout.ResponsiveFlowLayout();
        var oPanel = new sap.ui.commons.Panel({
            title: null,
            width: '400px'
        });
        // First row content
        var oLabel = new sap.ui.commons.Label();
        oLabel.setText("Select DCS :");
        oLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        //setInterval(plotSPCCHART(),1000);
        var oPlotButton = new sap.ui.commons.Button({
            text: 'Plot',
            width: "50px",
            press: plotSPCCHART
        });
        oPlotButton.addStyleClass("controlMargin");

        function creatCombo() {
            // Create a ComboBox
            dcsNameComboTemplate = new sap.ui.core.ListItem({
                text: "{dcsModel>DcsName}"
            });
            oComboBox4 = new sap.ui.commons.ComboBox({
                tooltip: "DCS Names"
            });
            oComboBox4.addStyleClass("controlMargin");
            var dcsModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = "DataCollectionSet";
            viewData.Projection = {
                DcsName: true
            };
            viewData.OrderBy = [{
                ColumnName: "DcsName",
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
                    dcsModel.setData({
                        dcsRows: data
                    });
                    sap.ui.getCore().setModel(dcsModel, "dcsModel");
                    oComboBox4.bindItems("dcsModel>/dcsRows", dcsNameComboTemplate);
                }
            });
            return oComboBox4;
        }
        //Raj start
        var listBoxLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '320px',
            columns: 3,
            widths: ['80px', '150px', '50px']
        });
        listBoxLayout.createRow(oLabel, creatCombo(), oPlotButton);
        //Raj END
        oPanel.addContent(listBoxLayout);
        //oPanel.addContent(creatCombo());
        //oPanel.addContent(oPlotButton);
        //rfl.addContent(oPanel);
        oLayout.createRow(oPanel);
        oLayout.createRow(panelChart);
        return oLayout;
        //This function is to plot the SPC chart
        function plotSPCCHART() {
            var selectedDCS = oComboBox4.getValue();
            // DCS DATA START
            // create a MatrixLayout with defined rows and cells
            var oLayoutPanel = null;
            oLayoutPanel = new sap.ui.commons.layout.MatrixLayout({
                layoutFixed: true,
                columns: 1,
                width: '100%'
            });
            oLayoutPanel.addStyleClass("layoutBorder");
            var attributeName = null;
            var upperLimit = null;
            var lowerLimit = null;
            $.get(xsOdataService + "/SPCDCSNAME.xsodata/DCSNAMEParameters(DCSNAME='" + selectedDCS + "')/Results?$format=json", function(data1) {
                returnValue1 = data1;
                for (var index = 0; data1.d.results.length > index; index++) {
                    attributeName = data1.d.results[index].AttributeName;
                    upperLimit = data1.d.results[index].UpperLimit;
                    lowerLimit = data1.d.results[index].LowerLimit;
                    //attributeName=data1.d.results[index].AttributeName;
                    oLayoutPanel.createRow(creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit));
                }
                panelChart.removeAllContent();
                panelChart.addContent(oLayoutPanel);
            }, "json");
        } //Plot END
        //      
        function creatDetailedChart(selectedDCS, attributeName, upperLimit, lowerLimit) {
            // DCS DATA END
            var oModel = new sap.ui.model.json.JSONModel();
            var viewData = {};
            viewData.EntityName = selectedDCS;
            viewData.Cmd = "GET_ALL";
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
                    value: "{SerialNumber}"
                }],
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
                    text: selectedDCS + "[ " + attributeName + " ]"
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