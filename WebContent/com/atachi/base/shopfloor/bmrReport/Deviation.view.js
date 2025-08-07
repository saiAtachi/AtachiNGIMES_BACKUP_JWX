sap.ui.jsview("com.atachi.base.shopfloor.bmrReport.Deviation", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.bmrReport.Deviation";
    },
    createContent: function(oController) {
        // This is fixed layout for Deviation Page and it must match with others.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var DeviationTable = new sap.ui.table.DataTable({
            width: '1060px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        DeviationTable.setVisibleRowCount(5);
        var DeviationCols = {
            "cols": [{
                "ColumnName": "Unit Number",
                "BindingAttribute": "UnitObj/UnitNumber"
            }, {
                "ColumnName": "DCS Source",
                "BindingAttribute": "DataSource"
            }, {
                "ColumnName": "DCS Source Name",
                "BindingAttribute": "DataSourceName"
            }, {
                "ColumnName": "OpenedAt",
                "BindingAttribute": "OpenedAt"
            }, {
                "ColumnName": "OpenedBy",
                "BindingAttribute": "OpenedContextObj/EmployeeName"
            }, {
                "ColumnName": "ClosedAt",
                "BindingAttribute": "ClosedAt"
            }, {
                "ColumnName": "ClosedBy",
                "BindingAttribute": "ClosedContextObj/EmployeeName"
            }, {
                "ColumnName": "Deviation Status",
                "BindingAttribute": "Status"
            }, ]
        };

        function reloadDeviationTable() {
            // this view is use to get history of Deviation Log.
            var viewData = {};
            viewData.EntityName = "Deviation";
            viewData.TimeZone = [{
                ColumnName: "OpenedAt"
            }, {
                ColumnName: "ClosedAt"
            }];
            viewData.Projection = {
                OpenedAt: true,
                SequenceId: true,
                NotifiedTo: true,
                Notification: true,
                NotificationSent: true,
                Status: true,
                UnitObj: {
                    UnitNumber: true
                },
                DataSource: true,
                DataSourceName: true,
                ClosedAt: true,
                OpenedContextObj: {
                    EmployeeName: true
                },
                ClosedContextObj: {
                    EmployeeName: true
                }
            };
            viewData.OrderBy = [{
                ColumnName: "Status",
                Desc: true
            }];
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryServiceDeviation.xsjs",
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
                    var DeviationModel = new sap.ui.model.json.JSONModel();
                    DeviationModel.setData({
                        DeviationRows: data,
                        DeviationCols: DeviationCols
                    });
                    DeviationTable.setModel(DeviationModel);
                    DeviationTable.bindAggregation("columns", "/DeviationCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    DeviationTable.bindRows("/DeviationRows");
                }
            });
        }
        reloadDeviationTable();
        var DeviationCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        DeviationCellMLC.setColSpan(10);
        DeviationCellMLC.addContent(DeviationTable);
        layout.createRow(DeviationCellMLC);
        return layout;
    }
});