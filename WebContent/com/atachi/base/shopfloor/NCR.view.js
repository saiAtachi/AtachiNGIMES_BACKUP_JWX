sap.ui.jsview("com.atachi.base.shopfloor.NCR", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.NCR";
    },
    createContent: function(oController) {
        // This is fixed layout for NCR Page and it must match with others.
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['100px', '160px', '160px', '160px', '160px', '160px', '100px', '70px']
        });
        var ncrTable = new sap.ui.table.DataTable({
            width: '1060px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true,
        });
        ncrTable.setVisibleRowCount(18);
        var ncrCols = {
            "cols": [{
                "ColumnName": "Unit Number",
                "BindingAttribute": "UnitObj/UnitNumber"
            }, {
                "ColumnName": "DCS Name",
                "BindingAttribute": "DCSObj/DcsName"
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
                "ColumnName": "NCR Status",
                "BindingAttribute": "Status"
            }, ]
        };
        var ncrModel = new sap.ui.model.json.JSONModel();

        function reloadNCRTable() {
            // this view is use to get history of NCR Log.
            var viewData = {};
            viewData.EntityName = "NCRLog";
            viewData.TimeZone = [{
                ColumnName: "OpenedAt"
            }, {
                ColumnName: "ClosedAt"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.Projection = {
                OpenedAt: true,
                SequenceId: true,
                NotifiedTo: true,
                Notification: true,
                NotificationSent: true,
                Status: true,
                ClosedAt: true,
                DCSObj: {
                    DcsName: true
                },
                UnitObj: {
                    UnitNumber: true
                },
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
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryServiceNCR.xsjs",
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
                    console.log("NCR LOG Data-", data);
                    ncrModel.setData({
                        ncrRows: data,
                        ncrCols: ncrCols
                    });
                    ncrTable.setModel(ncrModel);
                    ncrTable.bindAggregation("columns", "/ncrCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    ncrTable.bindRows("/ncrRows");
                }
            });
        }
        reloadNCRTable();
        // creating dialog box for unit.
        var ncrDialog = new sap.ui.commons.Dialog();
        ncrDialog.setKeepInWindow(true);
        ncrDialog.setWidth("530px");
        ncrDialog.setHeight("200px");
        ncrDialog.setTitle("Review / Close NCR");
        ncrDialog.setAutoClose(true);
        ncrDialog.addButton(buttonClose);
        ncrDialog.setDefaultButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        ncrDialog.setDefaultButton(buttonClose);
        var notifiedTo = new sap.ui.commons.Label({
            text: "NCR Notified To :",
            labelFor: "notifiedToTV"
        });
        var notifiedToTV = new sap.ui.commons.TextView();
        var notification = new sap.ui.commons.Label({
            text: "NCR Notification:",
            labelFor: "notificationTV"
        });
        var ncrStatus = new sap.ui.commons.TextView();
        var sequeceIdValue = 0;
        var notificationTV = new sap.ui.commons.TextView();
        var closeNCR = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Close NCR",
            press: function() {
                var createNCRLogData = {};
                var data = {};
                data.Status = "CLOSED";
                data.SequenceIdValue = sequeceIdValue;
                createNCRLogData.ContextKeyData = {
                    ContextId: CONTEXT_OBJECT.ContextId
                };
                createNCRLogData.JSONEntityData = data;
                createNCRLogData.schemaName = schemaPackName;
                createNCRLogData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/shopfloor/AddOrUpdateNCRLog.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(createNCRLogData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(data) {
                        console.log(data);
                        reloadNCRTable();
                        ncrStatus.setText(data);
                        closeNCR.setEnabled(false);
                        ncrDialog.close();
                        sendEmail();
                    }
                });
            }
        });
        //************************send email******************************
        function sendEmail() {
            console.log('In send mail')
            //var toAddressList = 'kishore@atachisystems.com,Mekala@atachisystems.com,muraly@atachisystems.com';
            var toAddressList = 'uday@atachisystems.com';
            toAddressList = toAddressList;
            console.log("Email List=" + toAddressList);
            var subject = "PLC Device Data Not With In Limit.";
            var body = "AttributeName NodeData value was not within the specified limit from 1550 to 1650. /n Thank You,/n Kishore Ginguru.";
            var data = {}
            data.flag = "sendemail";
            data.body = body;
            data.subject = subject;
            data.toAddressList = toAddressList;
            data.fromAddress = "ngimes@atachisystems.com";
            callNGIMES(data);
        }
        //******************************************************
        // creating layout for dialog box.
        var ncrDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 2,
            widths: ['110px', '390px']
        });
        ncrDialogLayout.createRow(notifiedTo, notifiedToTV);
        ncrDialogLayout.createRow(notification, notificationTV);
        ncrDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), closeNCR);
        ncrDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell(), ncrStatus);
        ncrDialog.addContent(ncrDialogLayout);
        ncrTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            var status = ncrModel.getProperty("Status", selectedRowIndex);
            console.log("status=", status);
            if (status == "OPEN") {
                sequeceIdValue = ncrModel.getProperty("SequenceId", selectedRowIndex);
                notifiedToTV.setText(ncrModel.getProperty("NotifiedTo", selectedRowIndex));
                notificationTV.setText(ncrModel.getProperty("Notification", selectedRowIndex));
                ncrDialog.open();
                closeNCR.focus();
                ncrStatus.setText("");
                closeNCR.setEnabled(true);
            }
        });
        var ncrCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        ncrCellMLC.setColSpan(10);
        ncrCellMLC.addContent(ncrTable);
        layout.createRow(ncrCellMLC);
        return layout;
    }
});