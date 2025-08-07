sap.ui.jsview("com.atachi.base.shopfloor.WorkOrder_History", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.WorkOrder_History";
    },
    createContent: function(oController) {
        var ServerResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H3
        });
        var workOrderPrint = [];
        // Create App User button
        var showWorkflow = new sap.ui.commons.Button({
            text: "Show Workflow",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                initializeDialogBox1();
            }
        });
        var woahHistoryCols = {
            "cols": [{
                "ColumnName": "OrderNumber",
                "BindingAttribute": "OrderNumber",
                "width": "98px"
            }, {
                "ColumnName": "PartName",
                "BindingAttribute": "PartName",
                "width": "80px"
            }, {
                "ColumnName": "PartRevision",
                "BindingAttribute": "PartRevision",
                "width": "80px"
            }, {
                "ColumnName": "Originator",
                "BindingAttribute": "Originator",
                "width": "80px"
            }, {
                "ColumnName": "Approver",
                "BindingAttribute": "Approver",
                "width": "70px"
            }, {
                "ColumnName": "CreationTime",
                "BindingAttribute": "CreationTime",
                "width": "125px"
            }, {
                "ColumnName": "ModifiedTime",
                "BindingAttribute": "ModifiedTime",
                "width": "125px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "110px"
            }, {
                "ColumnName": "CurrentOperationName",
                "BindingAttribute": "CurrentOperationName",
                "width": "130px"
            }]
        };
        var woahHistoryModel = new sap.ui.model.json.JSONModel();
        var woahHistoryTable = new sap.ui.table.DataTable({
            width: '1000px',
            visibleRowCount: 17,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: true
        });
        var searchLabel = new sap.ui.commons.Label({
            text: "Work Order Keyword:",
        });
        // this function is use to search result.
        var oSearch = new sap.ui.commons.SearchField({
            enableListSuggest: false,
            enableClear: true,
            startSuggestion: 0,
            search: function(oEvent) {
                var filterValue = oEvent.getParameter("query");
                if (filterValue != "") {
                    refreshWOHistory(filterValue + "%");
                }
            },
            suggest: function(oEvent) {
                var filterValue = oEvent.getParameter("value");
                if (filterValue != "") {
                    refreshWOHistory(filterValue + "%");
                }
            }
        });
        var workflowName = "";
        woahHistoryTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            workflowName = woahHistoryModel.getProperty("WorkflowName", selectedRowIndex);
            console.log("workflowName=", workflowName);
            showWorkflow.setEnabled(true);
        });

        function refreshWOHistory(filterValue) {
            workPrintButton.setEnabled(true);
            pdfButton.setEnabled(true);
            if (filterValue != undefined && filterValue != null) {
                var viewData = {};
                viewData.EntityName = "WorkOrderApprovalHistory";
                viewData.Condition = [{
                    ColumnName: "OrderNumber",
                    Value: filterValue,
                    ConType: "like"
                }];
                viewData.OrderBy = [{
                    ColumnName: "CreationTime",
                    Desc: true
                }];
                viewData.TimeZone = [{
                    ColumnName: "CreationTime"
                }, {
                    ColumnName: "ModifiedTime"
                }];
                viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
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
                        if (data != null && data != "") {
                            workOrderPrint = data;
                            woahHistoryModel.setData({
                                rows: data,
                                woahItems: woahHistoryCols
                            });
                            woahHistoryTable.setModel(woahHistoryModel);
                            woahHistoryTable.bindAggregation("columns", "/woahItems/cols", function(sId, oContext) {
                                var textTV = new sap.ui.commons.TextView();
                                var bindString = oContext.getProperty("BindingAttribute");
                                var bindwidth = oContext.getProperty("width");
                                return new sap.ui.table.Column(sId, {
                                    label: "{ColumnName}",
                                    template: textTV.bindText(bindString),
                                    width: bindwidth,
                                    sortProperty: bindString,
                                    filterProperty: bindString
                                });
                            });
                            woahHistoryTable.bindRows("/rows");
                            ServerResponse.setText("");
                        } else {
                            ServerResponse.setText("Invalid WorkOrder Number.");
                            woahHistoryTable.unbindRows();
                            workPrintButton.setEnabled(false);
                            pdfButton.setEnabled(false);
                        }
                    }
                });
            }
        }

        function updatePDFQuery(oper) {
            var pdfParam = oSearch.getValue();
            if (pdfParam != "") {
                var viewData = {};
                viewData.FormName = 'Work Order History';
                viewData.QueryName = 'Work Order History_Query';
                viewData.Operation = oper;
                viewData.paramVar = pdfParam;
                // start
                var problemUrl = "/" + schemaPackName + "/xsds/shopfloor/PDFQueryUpdate.xsjs?";
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                $.ajax({
                    method: 'POST',
                    url: problemUrl,
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    async: false,
                    success: function(response) {
                        console.log("Entered into Success " + response);
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            oResult.setText('undefined value from server');
                        } else {
                            oResult.setText(jqXHR.responseText);
                        }
                    }
                });
                // end
            } else {
                ServerResponse.setText("Please Enter Unit Number.");
            }
        }
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var pdfParam = oSearch.getValue();
                if (pdfParam == "") {
                    mbox("Error", "Error", "Please Enter Work Order Number ");
                    return false;
                }
                updatePDFQuery('reset');
                updatePDFQuery('update');
                var pdfData = 'Work Order History';
                var dbdet = schemaPackName;
                var dsdet = schemaPackName;
                var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/pdfgen?';
                aUrl1 = addURLParams(aUrl1, 'flag', 'pdfgen');
                aUrl1 = addURLParams(aUrl1, 'pdfData', pdfData);
                aUrl1 = addURLParams(aUrl1, 'dbdet', dbdet);
                aUrl1 = addURLParams(aUrl1, 'dsdet', dsdet);
                console.log('PDF URL:', aUrl1);
                window.open(aUrl1);
            }
        });
        // this function is use to initialize DialogBox.
        function initializeDialogBox1() {
            var editorDialog1 = new sap.ui.commons.Dialog();
            editorDialog1.setKeepInWindow(true);
            editorDialog1.setModal(false);
            editorDialog1.setResizable(true);
            editorDialog1.setTitle("Workflow [ " + workflowName + " ]");
            editorDialog1.setWidth("98%");
            editorDialog1.setHeight("98%");
            editorDialog1.setAutoClose(false);
            var buttonClose = new sap.ui.commons.Button({
                text: "Close",
                style: sap.ui.commons.ButtonStyle.Accept,
                press: closeDialog
            });
            editorDialog1.addButton(buttonClose);
            editorDialog1.setDefaultButton(buttonClose);
            editorDialog1.removeAllContent();
            var editorHTML1 = new sap.ui.core.HTML({
                content: '<div>' + '<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom1.html?workflowName=' + workflowName + '" name="editorHTML">' + '<p>Editor was not loaded properly, Please contact Administator.</p>' + '</object>' + '</div>'
            });
            editorDialog1.addContent(editorHTML1);
            editorDialog1.open();
        }

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        var workPrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                if (oSearch.getValue() == '' || oSearch.getValue() == null || oSearch.getValue() == undefined) {
                    mbox("ERROR", "Work Order", "Please Enter The Work Order Keyword");
                    return false;
                } else {
                    PrintRecord();
                }
            }
        });

        function PrintRecord() {
            var orderData = workOrderPrint;
            var workorderdNumber = orderData[0].OrderNumber;
            var searchParam = oSearch.getValue();
            var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
            sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
            winprint = window.open("", "NGIMES", sOption);
            winprint.document.write("<html>");
            winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}@page { margin-top: 14px;}</style>");
            winprint.document.write("</head>");
            winprint.document.write("<body>");
            winprint.document.write('<input type="button" value="PRINT PAGE" onclick="this.style.visibility=\'hidden\';window.focus();window.print();window.close();" />');
            winprint.document.write('<center><h2 style="font-family:Arial;">Work Order History Report</h2></center>');
            winprint.document.write("<table ><tr><td>Work Order Keyword       </td><td>:" + searchParam + "</td></tr></table>");
            //*********Start  Work In Progress Print**************//*  
            var table1 = "<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" + "<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>OrderNumber</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartName</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartRevision</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Originator</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Approver</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CreationTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>ModifiedTime</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" + "<th style='border : 2px solid black;padding: 5px;text-align: left;'>CurrentOperationName</th>" + "</tr>";
            for (var windex = 0; windex < orderData.length; windex++) {
                if (orderData[windex].OrderNumber != null && orderData[windex].OrderNumber != undefined) {
                    Order_Number = orderData[windex].OrderNumber
                } else {
                    Order_Number = "";
                }
                if (orderData[windex].PartName != null && orderData[windex].PartName != undefined) {
                    Part_Name = orderData[windex].PartName
                } else {
                    Part_Name = "";
                }
                if (orderData[windex].PartRevision != null && orderData[windex].PartRevision != undefined) {
                    Part_Revision = orderData[windex].PartRevision
                } else {
                    Part_Revision = "";
                }
                if (orderData[windex].Originator != null && orderData[windex].Originator != undefined) {
                    OriginatorData = orderData[windex].Originator
                } else {
                    OriginatorData = "";
                }
                if (orderData[windex].Approver != null && orderData[windex].Approver != undefined) {
                    Approve = orderData[windex].Approver
                } else {
                    Approve = "";
                }
                if (orderData[windex].CreationTime != null && orderData[windex].CreationTime != undefined) {
                    Creation_Time = orderData[windex].CreationTime
                } else {
                    Creation_Time = "";
                }
                if (orderData[windex].ModifiedTime != null && orderData[windex].ModifiedTime != undefined) {
                    Modified_Time = orderData[windex].ModifiedTime
                } else {
                    Modified_Time = "";
                }
                if (orderData[windex].Status != null && orderData[windex].Status != undefined) {
                    StatusData = orderData[windex].Status
                } else {
                    StatusData = "";
                }
                if (orderData[windex].CurrentOperationName != null && orderData[windex].CurrentOperationName != undefined) {
                    Current_OperationName = orderData[windex].CurrentOperationName
                } else {
                    Current_OperationName = "";
                }
                table1 += "<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (windex + 1) + "</td>" + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Order_Number) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Name) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Part_Revision) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (OriginatorData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Approve) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Creation_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Modified_Time) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (StatusData) + '</td>' + "<td style='border : 2px solid black;padding: 5px;text-align: left;'>" + (Current_OperationName) + '</td>' + '</tr>';
            }
            winprint.document.write('</table><br><br>');
            winprint.document.write(table1);
            winprint.document.write('</body></html>');
            winprint.window.stop();
        }
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['140px', '160px', '160px', '100px', '100px']
        });
        layout.createRow(searchLabel, oSearch, showWorkflow, workPrintButton, pdfButton);
        layout.createRow(ServerResponse);
        var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        unitStatusCellMLC.setColSpan(12);
        unitStatusCellMLC.addContent(woahHistoryTable);
        layout.createRow(unitStatusCellMLC);
        return layout;
    }
});