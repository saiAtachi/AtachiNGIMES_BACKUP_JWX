var probDetModel = null;
var solDetModelArray = [];
sap.ui.jsview("problem.solutionHistory", {
    getControlerName: function() {
        return "problem.solutionHistory";
    },
    createContent: function(oController) {
        console.log('Screen: solutionHistory.view.js');
        var userId = null,
            commentsSearchL = null,
            commentsSearchTF = null;
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1320px',
            columns: 4,
            widths: ['120px', '200px', '900px', '100px']
        });
        var searchLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '600px',
            columns: 3,
            widths: ['150px', '110px', '340px']
        });
        commentsSearchL = new sap.ui.commons.Label({
            text: " Search:",
            labelFor: "commentsSearchTF"
                //required : true
        });
        commentsSearchTF = new sap.ui.commons.TextField({
            tooltip: 'Please Enter Your Comments Here.',
            change: function() {
                if (commentsSearchTF.getValue().trim() != null && commentsSearchTF.getValue().trim() != '' && commentsSearchTF.getValue().trim() != undefined) {
                    commentsSearchTF.setValueState(sap.ui.core.ValueState.Success);
                }
            }
        });
        var reportTable = new sap.ui.table.DataTable({
            width: '1175px',
            visibleRowCount: 7,
            selectionMode: sap.ui.table.SelectionMode.Single,
            //title: "Reports",
            editable: true,
        });
        reportTable.setVisibleRowCount(18);
        var reportCols = {
            "cols": [{
                "ColumnName": "TicketID",
                "BindingAttribute": "TicketID",
                "width": "5px"
            }, {
                "ColumnName": "Solution Number",
                "BindingAttribute": "SolutionNumber",
                "width": "5px"
            }, {
                "ColumnName": "Discription",
                "BindingAttribute": "Discription"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status"
            }, {
                "ColumnName": "Priority",
                "BindingAttribute": "Priority"
            }, {
                "ColumnName": "ResolvedBy",
                "BindingAttribute": "ResolvedBy"
            }, {
                "ColumnName": "ResolvedDateTime",
                "BindingAttribute": "ResolvedDateTime"
            }]
        };
        var reportCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        reportCellMLC.setColSpan(4);
        probDetModel = new sap.ui.model.json.JSONModel();

        function reloadreportTable(likecond) {
            var viewData = {};
            viewData.Conditin = likecond;
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone; //ACTIVE_CONFIGURATION_OBJ.TimeZone
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/report_problem/SelectByQueryService.xsjs",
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
                    console.log("data is", data);
                    console.log("length isss", data.length);
                    var tempArr1 = [];
                    probDetModel.setData({
                        reportRows: data,
                        reportCols: reportCols
                    });
                    reportTable.setModel(probDetModel);
                    reportTable.bindAggregation("columns", "/reportCols/cols", function(sId, oContext) {
                        var textTV = new sap.ui.commons.TextView();
                        var bindString = oContext.getProperty("BindingAttribute");
                        return new sap.ui.table.Column(sId, {
                            label: "{ColumnName}",
                            template: textTV.bindText(bindString),
                            sortProperty: bindString,
                            filterProperty: bindString
                        });
                    });
                    reportTable.bindRows("/reportRows");
                }
            });
        }
        reloadreportTable('');
        var reportDialog = new sap.ui.commons.Dialog();
        reportDialog.setKeepInWindow(true);
        reportDialog.setWidth("1200px");
        reportDialog.setHeight("400px");
        reportDialog.setAutoClose(true);
        reportDialog.addButton(buttonClose);
        reportDialog.setDefaultButton(buttonClose);
        var buttonClose = new sap.ui.commons.Button({
            text: "Close",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: closeDialog
        });

        function closeDialog(oControlEvent) {
            oControlEvent.getSource().getParent().close();
        }
        reportDialog.addButton(buttonClose);
        var reportDescription = new sap.ui.commons.Label({
            text: "Problem Descrition:",
            labelFor: "reportDescriptionTV"
        });
        var reportDescriptionTV = new sap.ui.commons.TextView();
        var notification = new sap.ui.commons.Label({
            text: "Problem Details:",
            labelFor: "notificationTV"
        });
        var notificationTV = new sap.ui.commons.TextView();
        var solutionLabel = new sap.ui.commons.Label({
            text: "Solution:",
            labelFor: "reportDescriptionTV"
        });
        var solutionTF = new sap.ui.commons.TextArea({
            width: '400px',
            height: "100px"
        });
        var submmitButton = new sap.ui.commons.Button({
            style: sap.ui.commons.ButtonStyle.Accept,
            text: "Reply",
            press: replyMail
        });
        var searchButton = new sap.ui.commons.Button({
            text: "Find Solution",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                console.log('commentsSearchTF.getValue(): ', commentsSearchTF.getValue());
                var tempvar = commentsSearchTF.getValue();
                if (tempvar != null && tempvar != undefined && tempvar != '') {
                    reloadreportTable(tempvar);
                } else {
                    reloadreportTable('');
                }
            }
        });
        var backButton = new sap.ui.commons.Button({
            text: "Back",
            style: sap.ui.commons.ButtonStyle.Accept,
            press: function() {
                var panelObj = createPanelAndView("", "problem.Home");
                setLayoutRootTree(panelObj);
            }
        });
        var serverResponseTV = new sap.ui.commons.TextView();

        function replyMail() {
            var viewData = {};
            viewData.EntityName = "SupportUserDetails";
            viewData.Condition = [{
                ColumnName: "UserName",
                Value: userId
            }];
            viewData.Projection = {
                UserEmailId: true
            };
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/SelectByQueryService.xsjs",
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
                    console.log("Data-", data);
                    var toAddressList = data[0].UserEmailId;
                    toAddressList = toAddressList;
                    console.log("Email List=" + toAddressList);
                    var subject = "NGIMES Support Solution for " + reportDescriptionTV.getText();
                    var body = "Problem:- " + notificationTV.getText() + "Solution:  ==> " + solutionTF.getValue() + ".";
                    var toAddress = [];
                    if (toAddressList != null && toAddressList.length > 0) {
                        var aUrl1 = 'https://smtpb58cb6644.us1.hana.ondemand.com/SendEmailModule/Mail?';
                        aUrl1 = addURLParams(aUrl1, 'fromaddress', "kishore@atachisystems.com");
                        aUrl1 = addURLParams(aUrl1, 'mailtext', body);
                        aUrl1 = addURLParams(aUrl1, 'subjecttext', subject);
                        aUrl1 = addURLParams(aUrl1, 'toaddress', toAddressList);
                        $.ajax({
                            url: aUrl1,
                            method: 'POST',
                            success: function(myTxt) {
                                console.log(myTxt);
                                var statusObj = {};
                                statusObj.sentStatus = "Sent";
                                statusObj.sentList = toAddressList;
                                statusObj.notSentList = "";
                                serverResponseTV.setText("Mail Sent Successfully.");
                                alert("Mail Sent Successfully.");
                                return statusObj;
                            },
                            error: function(jqXHR, textStatus, errorThrown) {
                                if (jqXHR.responseText == undefined) {
                                    console.log('undefined value from server');
                                } else {
                                    console.log(jqXHR.responseText);
                                }
                            }
                        });
                    }
                }
            });
        }

        function addURLParams(url, paranName, paramValue) {
            url = url + paranName + '=' + paramValue + '&';
            return url;
        }
        var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
        serverResponseMLC.setColSpan(10);
        serverResponseMLC.addContent(serverResponseTV);
        var reportDialogLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '550px',
            columns: 2,
            widths: ['110px', '440px']
        });
        reportDialogLayout.createRow(reportDescription, reportDescriptionTV);
        reportDialogLayout.createRow(notification, notificationTV);
        reportDialogLayout.createRow(solutionLabel, solutionTF);
        reportDialogLayout.createRow(submmitButton);
        reportDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
        reportDialogLayout.createRow(new sap.ui.commons.layout.MatrixLayoutCell());
        reportDialogLayout.createRow(serverResponseMLC);
        reportDialog.addContent(reportDialogLayout);
        reportTable.attachRowSelect(function(event) {
            var selectedRowIndex = event.getParameter("rowContext");
            solDetModelArray = [];
            var pdet = {};
            console.log("probDetModel.getProperty: is ", probDetModel.getProperty("SolutionID", selectedRowIndex));
            console.log("TicketID", probDetModel.getProperty("TicketID", selectedRowIndex));
            pdet.SolID = probDetModel.getProperty("SolutionID", selectedRowIndex);
            pdet.SolutionNumber = probDetModel.getProperty("SolutionNumber", selectedRowIndex);
            pdet.TickID = probDetModel.getProperty("TicketID", selectedRowIndex);
            pdet.Discpn = probDetModel.getProperty("Discription", selectedRowIndex);
            pdet.Cmmts = probDetModel.getProperty("LARGECOMMENTS", selectedRowIndex);
            pdet.Stas = probDetModel.getProperty("Status", selectedRowIndex);
            pdet.Priority = probDetModel.getProperty("Priority", selectedRowIndex);
            pdet.Rslvd = probDetModel.getProperty("ResolvedBy", selectedRowIndex);
            pdet.RslvdDT = probDetModel.getProperty("ResolvedDateTime", selectedRowIndex);
            pdet.ApplicableServers = probDetModel.getProperty("ApplicableServers", selectedRowIndex);
            solDetModelArray[solDetModelArray.length] = pdet;
            console.log('pdet.Cmmts are: ', pdet.Cmmts);
            console.log("solDetModelArray is in 1 page: ", solDetModelArray.length);
            oApplicationHeader.setDisplayLogoff(true);
            oApplicationHeader.setUserName("Mr. " + sessionUserId);
            oApplicationHeader.setLogoSrc("images/NGIMES_2.png");
            var panelObj = createPanelAndView("", "problem.solutionUpdate");
            setLayoutRootTree(panelObj);
            
        });

        function setLayoutRootTree(tablePanel) {
            reportCellMLC.removeAllContent();
            reportCellMLC.addContent(tablePanel);
        }

        function removingDuplicates(arr) {
            var tmp = [];
            for (var i = 0; i < arr.length; i++) {
                if (tmp.indexOf(arr[i]) == -1) {
                    tmp.push(arr[i]);
                }
            }
            return tmp;
        }
        var reportPanel = new sap.ui.commons.Panel();
        var reportPanel = new sap.ui.commons.Panel({
            width: "1200px"
        });
        reportPanel.setTitle(new sap.ui.core.Title({
            text: "Solution Summary"
        }));
        reportPanel.removeAllContent();
        var solutionTitleTV = new sap.ui.commons.TextView({
            text: "Enter keywords to find matching solution"
        });
        var solutionTitleLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['200px', '80px', '110px', '80px', '10px']
        });
        searchLayout.createRow(commentsSearchTF, searchButton);
        solutionTitleLayout.createRow(solutionTitleTV);
        reportPanel.addContent(solutionTitleLayout);
        reportPanel.addContent(searchLayout);
        reportPanel.addContent(reportTable);
        reportCellMLC.addContent(reportPanel);
        layout.createRow(reportCellMLC);
        return layout;
    }
});