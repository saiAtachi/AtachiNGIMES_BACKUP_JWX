sap.ui.jsview("com.atachi.base.shopfloor.Deviation", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Deviation";
    },
    createContent: function(oController) {
        // This is fixed layout for Deviation Page and it must match with others.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var sequeceIdValue = 0;
        var DeviationTable = new sap.ui.table.DataTable({
            width: '1060px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        DeviationTable.setVisibleRowCount(18);
        var DeviationCols = {
            "cols": [{
                "ColumnName": "Sequence Id",
                "BindingAttribute": "SequenceId"
            }, {
                "ColumnName": "Unit Number",
                "BindingAttribute": "UnitObj/UnitNumber"
            }, {
                "ColumnName": "DCS Source",
                "BindingAttribute": "DataSource"
            }, {
                "ColumnName": "DCS Source Name",
                "BindingAttribute": "DataSourceName"
            }, {
                "ColumnName": "Lower Limit",
                "BindingAttribute": "LowerLimit"
            }, {
                "ColumnName": "Upper Limit",
                "BindingAttribute": "UpperLimit"
            }, {
                "ColumnName": "Deviation",
                "BindingAttribute": "Deviation"
            }, {
                "ColumnName": "Comments",
                "BindingAttribute": "Comments"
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
        var DeviationModel = new sap.ui.model.json.JSONModel();

        function reloadDeviationTable() {
            // this view is use to get history of Deviation Log.
            var viewData = {};
            viewData.EntityName = "Deviation";
            viewData.TimeZone = [{ ColumnName: "OpenedAt" }, { ColumnName: "ClosedAt" }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                LowerLimit: true,
                UpperLimit: true,
                Deviation: true,
                Comments: true,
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
                url: "/"+schemaPackName+"/xsds/shopfloor/SelectByQueryServiceDeviation.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                success: function(data) {
                    console.log("Deviation LOG Data-", data);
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
        // creating dialog box for unit.
        var DeviationDialog = new sap.ui.commons.Dialog();
        DeviationDialog.setKeepInWindow(true);
        DeviationDialog.setWidth("530px");
        DeviationDialog.setHeight("200px");
        DeviationDialog.setTitle("Review / Close Deviation");
        DeviationDialog.setAutoClose(true);
        DeviationDialog.addButton(buttonClose);
        DeviationDialog.setDefaultButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        DeviationDialog.setDefaultButton(buttonClose);
        var notifiedTo = new sap.ui.commons.Label({
            text: "Deviation Notified To :",
            labelFor: "notifiedToTV"
        });
        var notifiedToTV = new sap.ui.commons.TextView();
        var notification = new sap.ui.commons.Label({
            text: "Deviation Notification:",
            labelFor: "notificationTV"
        });
        var DeviationStatus = new sap.ui.commons.TextView();
        var notificationTV = new sap.ui.commons.TextView();
        var closeDeviation = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Close Deviation",
            press: function() {
                var createDeviationLogData = {};
                var data = {};
                data.Status = "CLOSED";
                data.SequenceIdValue = sequeceIdValue;
                createDeviationLogData.ContextKeyData = {
                    ContextId: CONTEXT_OBJECT.ContextId
                };
                createDeviationLogData.JSONEntityData = data;
                createDeviationLogData.schemaName = schemaPackName;
                createDeviationLogData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/AddOrUpdateDeviation.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createDeviationLogData),
                    dataType: "json",
                    beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                    complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                    success: function(data) {
                        console.log(data);
                        reloadDeviationTable();
                        DeviationStatus.setText(data);
                        closeDeviation.setEnabled(false);
                        DeviationDialog.close();
                    }
                });
            }
        });
        // creating layout for dialog box.
        var DeviationDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 2,
            widths: ['110px', '390px']
        });
        DeviationDialogLayout.createRow(notifiedTo, notifiedToTV);
        DeviationDialogLayout.createRow(notification, notificationTV);
        DeviationDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), closeDeviation);
        DeviationDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), DeviationStatus);
        DeviationDialog.addContent(DeviationDialogLayout);
        DeviationTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var status = DeviationModel.getProperty("Status", selectedRowIndex);
            console.log("status=", status);
            if (status == "OPEN") {
                sequeceIdValue = DeviationModel.getProperty("SequenceId", selectedRowIndex);
                notifiedToTV.setText(DeviationModel.getProperty("NotifiedTo", selectedRowIndex));
                notificationTV.setText(DeviationModel.getProperty("Notification", selectedRowIndex));
                DeviationDialog.open();
                closeDeviation.focus();
                DeviationStatus.setText("");
                closeDeviation.setEnabled(true);
            }
        });
        var DeviationCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        DeviationCellMLC.setColSpan(10);
        DeviationCellMLC.addContent(DeviationTable);
        layout.createRow(DeviationCellMLC);
        return layout;
    }
});