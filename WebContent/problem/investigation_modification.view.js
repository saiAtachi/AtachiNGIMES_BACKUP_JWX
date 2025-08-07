var returnedID = "The Value Is Empty";
var attData = '';
var attchArr = [];
var slctdFileName = null;
var slctdFileType = null;
var slctdId = null;
sap.ui.jsview("problem.investigation_modification", {
    /**
     * Specifies the Controller belonging to this View. In the case that it is
     * not implemented, or that "null" is returned, this View does not have a
     * Controller.
     *
     * @memberOf reportproblem.login
     */
    getControllerName: function() {
        return "problem.investigation_modification";
    },
    /**
     * Is initially called once after the Controller has been instantiated. It
     * is the place where the UI is constructed. Since the Controller is given
     * to this method, its event handlers can be attached right away.
     *
     * @memberOf reportproblem.login
     */
    createContent: function(oController) {
        console.log('Screen: investigation_modification.view.js');
        var pdfdocbody = null;
        var rcaFactorNameCombo = null;
        var rcaFactorNameComboLebel = null;
        var rcaFactorDescLabel = null;
        var rcaFactorDescTF = null;
        var factorTypeL = null;
        var checkListIdLabel = null;
        var checkListIdCombo = null;
        var problemIdLabel = null;
        var problemIdCombo = null;
        var factorTypeDropDown = null;
        var attachemntsL = null;
        var RcaSummaryTF = null;
        var oFileUploader = null;
        var oFileUploader1 = null;
        var oFileUploader2 = null;
        var oFileUploader3 = null;
        var oFileUploader4 = null;
        var oFileUploader5 = null;
        //var createRcaFactorButton = null;
        var checklistSelecteddata = '';
        var deleteRcaFactorButton = null;
        var investigationArr = {};
        var checkBox = [];
        var detailsPanel = [];
        var RcaSummaryTF = [];
        var test = [];
        var checkListArray = [];
        var TArray = {};
        var prblmid = null;
        var ChecklistretriveArray = {};
        var checkListDataItemLayout = [];
        var checkListCellMLC1 = [];
        var checkListCell = [];
        var createRcaFactorButton = [];
        //	----------------------------
        var fileLayout = new sap.ui.commons.layout.MatrixLayout();
        // -----------------------------
        var fileDialog = new sap.ui.commons.Dialog();
        // -----------------------------
        var rcaFactorModificationLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '800px',
            columns: 5,
            widths: ['100px', '200px', '250px', '140px', '110px']
        });

        function CheckboxClick(event) {
            var data = {};
            var attrName = event.getSource().getText();
            var value = event.getSource().getChecked();
            data.KeyValue = attrName;
            data.Value = value;
            checkListArray[checkListArray.length] = data;
            console.log('checkListArray--', checkListArray);
        }
        var sel = iTabStrip.getSelectedIndex();
        console.log('sel:', sel)
        var t = iTabStrip.getTabs()[sel];
        var tabheaders = t.getText();
        console.log('sel:', t)
        console.log('currenttab:', tabheaders)
        rcaFactorNameFlag = true;
        rcaFactorDescTFFlag = true;
        factorTypeL = new sap.ui.commons.Label({
            text: " FactorType:",
            labelFor: "factorTypeDropDown"
        });
        checkListIdLabel = new sap.ui.commons.Label({
            text: "Select CheckList :",
            required: true,
            labelFor: "checkListIdCombo"
        });
        problemIdLabel = new sap.ui.commons.Label({
            text: "Problem ID :",
            required: true,
            labelFor: "problemIdCombo"
        });
        problemIdCombo = new sap.ui.commons.DropdownBox({
            change: function() {
                problemIdCombo.setValue(this.getValue());
                ProblemIdPrintButton.setEnabled(true);
                pdfButton.setEnabled(true);
                console.log('ComboBoxChange:', this.getValue());
                var selecproblemid = problemIdCombo.getValue();
                loadretriveproblemiddata(selecproblemid)
            }
        });
        problemIdCombo.setEditable(true);
        problemIdCombo.setTooltip("Problem ID");
        var ProblemIdPrintButton = new sap.ui.commons.Button({
            text: "Print",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                var ProblemId = problemIdCombo.getValue();
                var sOption = "toolbar=yes,location=yes,directories=yes,menubar=yes,";
                sOption += "scrollbars=yes,width=1000,height=800,left=25,top=25";
                ProblemIdprint = window.open("", "NGIMES", sOption);
                ProblemIdprint.document.write("<html>");
                ProblemIdprint.document.write("<head>");
                ProblemIdprint.document.write("<style>")
                var PanelStyle = "tr,td,h3,p{font-family:Arial;font-size:11px;}" + "div.panel {background-color: #96a8c3;color:white;line-height: 16px;min-height: 19px;padding-top: 0px;padding-right: 10px;padding-bottom: 0px;padding-left: 10px;}.alignTop{vertical-align: middle;}";
                ProblemIdprint.document.write("" + PanelStyle + "</style>")
                ProblemIdprint.document.write("</head>");
                ProblemIdprint.document.write("<body>");
                ProblemIdprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
                ProblemIdprint.document.write("<center><h2 style='font-family:Arial;'>ProblemId(" + ProblemId + ") Report</h2></center>");
                for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                    var PanelContent = '';
                    var PanelHeader = detailsPanel[panelno].getText();
                    var PanelClass = "<div class='panel'>" + "<p><font size='3'>" + PanelHeader + "</font></p></div>";
                    var RcaSummary = RcaSummaryTF[panelno].getValue();
                    Checkdatalength = checkListCell[panelno].getRows();
                    for (var chk = 0; chk < Checkdatalength.length; chk++) {
                        if (Checkdatalength.length > 0) {
                            var Checklistdata = checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].getText();
                            var ChecklistdatacheckedItem = checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0];
                            var CheckBoxFlag = ChecklistdatacheckedItem.getChecked();
                            if (CheckBoxFlag) {
                                PanelContent += "<input type='checkbox' checked disabled>" + Checklistdata + " <br>";
                            } else {
                                PanelContent += "<input type='checkbox' disabled >" + Checklistdata + " <br>";
                            }
                        }
                    }
                    PanelClass += "<div id = 'mypanelcontent'><div class='panel-body'>" + PanelContent + "</div>";
                    PanelClass += "<div id = 'myDiv'><div><label for='SummaryData' CssClass='alignTop'><b>Summary:</b><textarea rows='4' cols='50' name='SummaryData' readonly >" + RcaSummary + "</textarea></label></div>";
                    ProblemIdprint.document.write(PanelClass);
                }
                ProblemIdprint.document.write('</body></html>');
                ProblemIdprint.window.stop();
                
                console.log('documentbody:', ProblemIdprint.document.getElementsByTagName('html')[0].innerHTML)
                pdfdocbody = ProblemIdprint.document.getElementsByTagName('html');
                console.log('pdfdocumentbody:', pdfdocbody)
            }
        });
        var pdfButton = new sap.ui.commons.Button({
            text: "Save As PDF",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: false,
            press: function() {
                var ProblemId = problemIdCombo.getValue();
                var pdf = new jsPDF('p', 'pt', 'a4');
                source = window.document.getElementById('__box47-CB');
                console.log('source:', source);
                sourcepanel = window.document.getElementsByClassName('sapUiTabPanel');
                console.log('sourcepanel:', sourcepanel);
                
                pdf.addHTML(window.document.getElementsByClassName('sapUiTabPanel'), function() {
                    pdf.save(ProblemId + '.pdf');
                });
              
            }
        });
        var completeButton = new sap.ui.commons.Button({
            text: "Complete",
            style: sap.ui.commons.ButtonStyle.Accept,
            enabled: true,
            press: function() {
                var file = new File()
                console.log('file:', file)
                   
                updateTicketdetailsStatus("Closed")
                refreshalldata()
            }
        });

        function load_binary_resource() {
            var url = 'https://api.box.com/oauth2/token';
            var form = new FormData();
            var fileBody = '<p>hey!<p>';
            var blobnew = new Blob([fileBody], {
                type: 'text/xml'
            });
            var filepath = "@C:\\Users\\Anand\\Test.docx"
            form.append('file', blobnew);
            form.append('parent_id', '0');
            var uploadurlfile = 'https://upload.box.com/api/2.0/files'
            var data = {
                attributes: {
                    "name": "Test.docx",
                    "parent": {
                        "id": "0"
                    }
                },
                file: '@C:\\Users\\Anand\\Test.docx'
            }
            var uploadUrl = 'https://upload.box.com/api/2.0/files/content';
            var xhr = new XMLHttpRequest();
            if ('withCredentials' in xhr) {
                xhr.open('POST', uploadurlfile, true);
            } else if (typeof XDomainRequest != "undefined") {
                xhr = new XDomainRequest(); //for IE
                xhr.open('POST', uploadurlfile);
            } else {
                xhr.open('POST', uploadurlfile, true);
            }
            xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
            xhr.setRequestHeader('Authorization', 'Bearer cUl51T2PPXBVt9HrtgEH0CEHOqbkLUAn');
            xhr.setRequestHeader('Access-Control-Allow-Methods', 'API, CRUNCHIFYGET, GET, POST, PUT, UPDATE, OPTIONS');
            xhr.setRequestHeader('Access-Control-Allow-Credentials', 'true');
            xhr.setRequestHeader('Access-Control-Allow-Headers', 'x-requested-with,Content-Type,origin, content-type, accept');
            xhr.setRequestHeader('Access-Control-Request-Headers', 'origin, content-type, accept');
            xhr.withCredentials = false;
            xhr.setRequestHeader('Content-Type', 'multipart/form-data');
            // xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
            xhr.send(JSON.stringify(data));
            xhr.onreadystatechange = function() {
                    if (xhr.status == 201) {
                        console.log(xhr.response);
                    }
                }
            var headers = {
                'Authorization': 'Bearer cUl51T2PPXBVt9HrtgEH0CEHOqbkLUAn',
                'Access-Control-Allow-Origin': '*'
            };
            
        }
        loadAppUserData();
        createRcaFactorComponents();
        function updateTicketdetailsStatus(Status) {
            var Ticketdetails = {};
            Ticketdetails.KeyData = problemIdCombo.getValue();
            Ticketdetails.Status = Status;
            Ticketdetails.schemaName = schemaPackName;
            Ticketdetails.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/report_problem/TicketDetailsStatusUpdate.xsjs",
                contentType: "application/json",
                data: JSON.stringify(Ticketdetails),
                dataType: "json",
                async: false,
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(updatedata) {
                    ServerResponse.setText(JSON.stringify(updatedata.responseText))
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            })
        }

        function loadretriveproblemiddata(problemid) {
                refreshalldata()
                var retriveTicketDetailsData = null;
                var retriveTicketdetails = {};
                retriveTicketdetails.EntityName = "TicketDetails";
                retriveTicketdetails.Condition = [{
                    ColumnName: "TicketID",
                    Value: problemid
                }];
                retriveTicketdetails.Projection = {
                    TicketID: true,
                    Status: true
                };
                retriveTicketdetails.schemaName = schemaPackName;
                retriveTicketdetails.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(retriveTicketdetails),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(retriveTicketdata) {
                        retriveTicketDetailsData = retriveTicketdata;
                        console.log('retriveTicketDetailsData', retriveTicketDetailsData);
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                })
                var problemidviewData = {};
                var problemidretriveArr = {};
                problemidviewData.EntityName = "RcaChecklist";
                problemidviewData.Condition = [{
                    ColumnName: "ProblemId",
                    Value: problemid
                }];
                problemidviewData.OrderBy = [{
                    ColumnName: "ProblemId",
                    Desc: false
                }];
                problemidviewData.schemaName = schemaPackName;
                problemidviewData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(problemidviewData),
                    dataType: "json",
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(retrivedata) {
                        console.log('data in load RcaChecklist: ', retrivedata);
                        problemidretriveArr = retrivedata;
                        console.log('problemidretriveArr first: ', problemidretriveArr, 'retrivedatalength:', retrivedata.length);
                        if (retrivedata.length > 0) {
                            console.log('retriveTicketDetailsData', retriveTicketDetailsData.length)
                            if (retriveTicketDetailsData.length > 0) {
                                if (retriveTicketDetailsData[0].Status != "Closed") completeButton.setEnabled(true);
                                console.log('retriveTicketDetailsDataStatus', retriveTicketDetailsData[0].Status)
                            }
                            for (var retriveindex = 0; retriveindex < retrivedata.length; retriveindex++) {
                                varretrivercaName = problemidretriveArr[retriveindex].RcaName.Name;
                                var retrivercaSummary = problemidretriveArr[retriveindex].RcaSummary;
                                var retrivechecklistdata = problemidretriveArr[retriveindex].RcaChecklist1;
                                retrivechecklistdata = retrivechecklistdata.split(',');
                                console.log('retrivechecklistdata:', retrivechecklistdata);
                                for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                                    if (retriveTicketDetailsData.length > 0) {
                                        if (retriveTicketDetailsData[0].Status == "Closed") {
                                            RcaSummaryTF[panelno].setEditable(false);
                                            createRcaFactorButton[panelno].setEnabled(false);
                                        }
                                    }
                                    if (varretrivercaName == detailsPanel[panelno].getText()) {
                                        RcaSummaryTF[panelno].setValue(retrivercaSummary)
                                        Checkdatalength = checkListCell[panelno].getRows()
                                        for (var chk = 0; chk < Checkdatalength.length; chk++) {
                                            if (retrivechecklistdata.length > 0) {
                                                for (var checkindex = 0; checkindex < retrivechecklistdata.length; checkindex++) {
                                                    console.log('retrivechecklistdata[0]:', retrivechecklistdata.length);
                                                    if (retriveTicketDetailsData.length > 0) {
                                                        if (retriveTicketDetailsData[0].Status == "Closed") checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setEnabled(false);
                                                    }
                                                    var retrivechecklistdataString = retrivechecklistdata[checkindex];
                                                    if (retrivechecklistdataString.includes(checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].getText())) {
                                                        checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setChecked(true);
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
        function refreshalldata() {
            for (var panelno = 0; panelno < detailsPanel.length; panelno++) {
                RcaSummaryTF[panelno].setValue('')
                RcaSummaryTF[panelno].setEditable(true);
                createRcaFactorButton[panelno].setEnabled(true);
                Checkdatalength = checkListCell[panelno].getRows()
                completeButton.setEnabled(false);
                for (var chk = 0; chk < Checkdatalength.length; chk++) {
                    checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setChecked(false);
                    checkListCell[panelno].getRows()[chk].getCells()[0].getContent()[0].setEnabled(true);
                }
            }
        }

        function loadAppUserData() {
            var viewData = {};
            viewData.EntityName = "RcaFactor";
            viewData.OrderBy = [{
                ColumnName: "Name",
                Desc: false
            }];
            viewData.Limit = 500;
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
                    console.log('data in load RCAFactor: ', data);
                    investigationArr = data;
                    console.log('investigationArr first: ', investigationArr);
                    setLayouts();
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }

        function createRcaFactorComponents() {
            console.log('createRcaFactorComponents');
            rcaFactorNameCombo = new sap.ui.commons.ComboBox({
                change: function() {
                    NameFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue == '') mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else if (currentValue.length > ValidationLimits.ATA_124_EQMT_EQUIPMENTNAME_MAX_LENGTH) mbox("ERROR", " Name", ValidationMessages.ATA_0036_EQMTNAME_LEVEL_LENGTH_MAX_ERROR);
                    else if (!currentValue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)) mbox("ERROR", " Name", ValidationMessages.ATA_008_ALPHA_NUMERIC);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", " Name", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        NameFlag = true;
                    }
                }
            });
            rcaFactorNameCombo.setPlaceholder("Enter RcaFactor Name");
            rcaFactorNameCombo.setTooltip("This field should be Alphabet");
            rcaFactorNameCombo.setEditable(true);
            rcaFactorNameComboTemplate = new sap.ui.core.ListItem({
                text: "{distinctRcaFactor>Name}"
            });
            rcaFactorNameComboLebel = new sap.ui.commons.Label({
                text: "RcaFactor Name:",
                required: true,
            });
            rcaFactorDescLabel = new sap.ui.commons.Label({
                text: " RcaFactor Desc:",
                labelFor: "rcaFactorDescTF"
            });
            rcaFactorDescTF = new sap.ui.commons.TextField({
                change: function() {
                    DescTFFlag = false;
                    var currentValue = this.getValue();
                    this.setValueState(sap.ui.core.ValueState.Error);
                    if (currentValue.length > ValidationLimits.ATA_125_EQMT_EQUIPMENTDESC_MAX_LENGTH) mbox("ERROR", " Description", ValidationMessages.ATA_0077_CERTIDESC_LENGTH_MAX_ERROR);
                    else if (currentValue.charAt("0") == " ") mbox("ERROR", " Description", ValidationMessages.ATA_0016_EMPTY);
                    else {
                        this.setValueState(sap.ui.core.ValueState.Success);
                        rcaFactorDescTFFlag = true;
                    }
                }
            });
            var FactorType = new sap.ui.commons.ListBox({
                items: [
                    new sap.ui.core.ListItem({
                        text: "Man"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Machine"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Material"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Manufacturing Process"
                    }),
                    new sap.ui.core.ListItem({
                        text: "Process Step"
                    }),
                    new sap.ui.core.ListItem({
                        text: "System"
                    })
                ]
            });
            factorTypeDropDown = new sap.ui.commons.DropdownBox({
                tooltip: "Please Select FactorType.",
                displaySecondaryValues: false,
                "association:listBox": FactorType
            });
            checkListIdCombo = new sap.ui.commons.DropdownBox();
            checkListIdCombo.setEditable(true);
            checkListIdCombo.setTooltip("Select CheckList");
            ServerResponse = new sap.ui.commons.TextView({
                design: sap.ui.commons.TextViewDesign.H5
            });
        }

        function setLayouts() {
            var oAttributeMapData = {};
            oAttributeMapData.EntityName = "RcaFactor";
            oAttributeMapData.schemaName = schemaPackName;
            oAttributeMapData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                contentType: "application/json",
                data: JSON.stringify(oAttributeMapData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(data) {
                    console.log('data 123 data 4', data);
                    if (data != "") {
                        var tt = 0;
                        var viewData = {};
                        viewData.EntityName = "TicketDetails";
                        viewData.Projection = {
                            TicketID: true,
                        };
                        viewData.OrderBy = [{
                            ColumnName: "TicketID",
                            Desc: true
                        }];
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
                            success: function(result) {
                                if (result.length > 0) {
                                    console.log("In success..");
                                    console.log("Into Success: ", result, " result.lenght", result.length);
                                    problemIdCombo.addItem(new sap.ui.core.ListItem({
                                        text: '---Select---'
                                    }));
                                    for (var i = 0; i < result.length; i++) {
                                        problemIdCombo.addItem(new sap.ui.core.ListItem({
                                            text: result[i].TicketID
                                        }));
                                    }
                                } else {
                                    console.log("There are no comments available for this Tickets..");
                                }
                            }
                        });
                        rcaFactorModificationLayout.createRow(problemIdLabel, problemIdCombo, completeButton, ProblemIdPrintButton, pdfButton);
                        for (var indexInner = 0; indexInner < investigationArr.length; indexInner++) {
                            console.log('check var: ', investigationArr[indexInner].CheckListID.CheckListName);
                            var TempRCAFacName = data[indexInner].Name;
                            var tempChckData = {};
                            oFileUploader = new sap.ui.commons.FileUploader({
                                name: "Attachments",
                                maximumFileSize: 300,
                                mimeType: "image,pdf,video/mp4,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
                                fileType: "jpg,jpeg,png,gif,txt,doc,docx,pdf,mp4",
                                uploadOnChange: false,
                                multiple: false,
                                fileSizeExceed: function(oEvent) {
                                    var sName = oEvent.getParameter("fileName");
                                    var fSize = oEvent.getParameter("fileSize");
                                    var fLimit = oFileUploader.getMaximumFileSize();
                                    sap.ui.commons.MessageBox.show("File: " + sName + " is of size " + fSize + " MB which exceeds the file size limit of " + fLimit + " MB.", "ERROR", "File size exceeded");
                                },
                                change: function(oEvent) {
                                    isFileSelected = true;
                                    console.log('problemIdCombo.getValue() inside:', problemIdCombo.getValue());
                                    oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                        name: "TickedId",
                                        value: problemIdCombo.getValue()
                                    }));
                                },
                                typeMissmatch: function(oEvent) {
                                    var sName = oEvent.getParameter("fileName");
                                    var sType = oEvent.getParameter("fileType");
                                    var sMimeType = oFileUploader.getMimeType();
                                    if (!sMimeType) {
                                        sMimeType = oFileUploader.getFileType();
                                    }
                                    sap.ui.commons.MessageBox.show("File: " + sName + " is of type " + sType + " .Allowed types are: " + sMimeType + ".", "ERROR", "Wrong File type");
                                },
                            });
                            RcaSummaryTF[indexInner] = new sap.ui.commons.TextArea({
                                tooltip: 'Please Enter Your Comments Here.',
                                width: '250px'
                            });
                            console.log('NewRcaNameafter:', RcaSummaryTF);
                            RcaSummaryL = new sap.ui.commons.Label({
                                text: "Summary:",
                                labelFor: "RcaSummaryTF",
                                required: true
                            });
                            attachemntsL = new sap.ui.commons.Label({
                                text: "Attachments:",
                                labelFor: "oFileUploader"
                            });
                            checkListDataItemLayout[indexInner] = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 2,
                                widths: ['100px', '560px']
                            });
                            console.log('1234');
                            var tempvar = data[indexInner].CheckListID.CheckListName;
                            var oAttributeMapData = {};
                            var chklist = {};
                            oAttributeMapData.EntityName = "CheckListItems";
                            oAttributeMapData.Condition = [{
                                ColumnName: "CheckListName",
                                Value: data[indexInner].CheckListID.CheckListName
                            }];
                            checkListCell[indexInner] = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 1
                            });
                            TestMatrixlayout = new sap.ui.commons.layout.MatrixLayout({
                                layoutFixed: true,
                                width: '660px',
                                columns: 1
                            });
                            var tt1 = 0;
                            oAttributeMapData.schemaName = schemaPackName;
                            oAttributeMapData.cdsName = cdsName;
                            $.ajax({
                                type: "POST",
                                url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                                contentType: "application/json",
                                data: JSON.stringify(oAttributeMapData),
                                dataType: "json",
                                async: false,
                                beforeSend: function(data1) {
                                    sap.ui.core.BusyIndicator.show(0);
                                },
                                complete: function(data1) {
                                    sap.ui.core.BusyIndicator.hide();
                                },
                                success: function(data1) {
                                    chklist = data1;
                                    console.log('data[indexInner].CheckListID.CheckListName in success: ', tempvar);
                                    console.log('chklist: ', chklist);
                                    console.log('data1: ', data1);
                                    console.log('chklist after: ', chklist);
                                    for (var indexInner1 = 0; indexInner1 < chklist.length; indexInner1++) {
                                        console.log('chklist[0].CheckListName-', chklist[indexInner1].CheckListItemName);
                                       
                                        checkBox[tt1] = new sap.ui.commons.CheckBox({
                                            text: chklist[indexInner1].CheckListItemName,
                                            change: CheckboxClick
                                        });
                                        checkBoxtext = new sap.ui.commons.CheckBox({
                                            text: chklist[indexInner1].CheckListItemName,
                                            change: CheckboxClick
                                        });
                                        ChecklistretriveArray = checkBox[tt1];
                                        checkListCell[indexInner].createRow(checkBox[tt1]);
                                        checkListCellMLC1[indexInner] = new sap.ui.commons.layout.MatrixLayoutCell();
                                        checkListCellMLC1[indexInner].setColSpan(4);
                                        checkListCellMLC1[indexInner].addContent(checkListCell[indexInner]);
                                        checkListDataItemLayout[indexInner].createRow(checkListCellMLC1[indexInner]);
                                        console.log('ChecklistValueArray:', checkBox[checkBox.length]);
                                        tempChckData.CLName0 = data[indexInner].CheckListID.CheckListName;
                                        tt1++;
                                    }
                                    console.log('checkBox arr new:', checkBox);
                                    tempChckData.CLIData0 = chklist;
                                    checkListDataItemLayout[indexInner].createRow(RcaSummaryL, RcaSummaryTF[indexInner]);
                                    checkListDataItemLayout[indexInner].createRow(attachemntsL, oFileUploader);
                                    createRcaFactorButton[indexInner] = new sap.ui.commons.Button({
                                        text: "Save",
                                        style: sap.ui.commons.ButtonStyle.Accept,
                                        press: function() {
                                            if (problemIdCombo.getValue() != "---Select---") {
                                                console.log('SelectCheckListId:', checklistSelecteddata)
                                                console.log('SelectCheckListId:', checklistSelecteddata)
                                                console.log('chklistId:', chklist)
                                                checklistSelecteddata = '';
                                                var SaveButtonIndex = createRcaFactorButtonIndexbutton.getText();
                                                var RcaName = detailsPanel[SaveButtonIndex].getText();
                                                console.log('RcaName:', RcaName)
                                                Checkdatalength = checkListCell[SaveButtonIndex].getRows()
                                                for (var chk = 0; chk < Checkdatalength.length; chk++) {
                                                    var ChecklistdatacheckedItem = checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0];
                                                    checkdataflag = ChecklistdatacheckedItem.getChecked();
                                                    if (checkdataflag) {
                                                        console.log('checkdataflagnew:', checkdataflag)
                                                        console.log('checkdataflag:', checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getChecked())
                                                        attrName = checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getText();
                                                        console.log('checkdataflag:', checkListCell[SaveButtonIndex].getRows()[chk].getCells()[0].getContent()[0].getText());
                                                        checklistSelecteddata = checklistSelecteddata + attrName + ',';
                                                    }
                                                }
                                                RcaSummary = RcaSummaryTF[SaveButtonIndex].getValue();
                                                console.log('RcaSummary:', RcaSummary)
                                                createRcaFactor(RcaName, checklistSelecteddata, RcaSummary, test);
                                                updateTicketdetailsStatus("InProgress");
                                            }
                                        }
                                    });
                                    var createRcaFactorButtonIndexbutton = new sap.ui.commons.Button({
                                        text: indexInner,
                                        style: sap.ui.commons.ButtonStyle.Accept,
                                        enabled: true,
                                        press: function() {
                                            var SaveButtonIndex = createRcaFactorButtonIndexbutton.getText();
                                            var panelcontent = detailsPanel[SaveButtonIndex].getContent();
                                            var Checkdatalength = checkListCell[SaveButtonIndex].getRows()
                                            var Checkdatarows = checkListCell[SaveButtonIndex].getRows()[0].getCells()[0].getContent()[0].getText();
                                            var RcaSummary = RcaSummaryTF[SaveButtonIndex].getValue();
                                            console.log('textbox:', panelcontent)
                                            console.log('RcaSummary:', RcaSummary)
                                            console.log('sellectedpaneltext:', detailsPanel[SaveButtonIndex]);
                                            console.log('Checkdatarows:', Checkdatalength.length);
                                        }
                                    });
                                    checkListDataItemLayout[indexInner].createRow(createRcaFactorButton[indexInner], "");
                                }
                            });
                            console.log('problemIdCombo.getValue()', problemIdCombo.getValue());
                            if (indexInner == 0) {
                                TArray.rcaN = data[indexInner].Name;
                                TArray.SummaryTF = RcaSummaryTF;
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "rcaName",
                                    value: data[indexInner].Name
                                }));
                                console.log('prblmid1', problemIdCombo.getValue());
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "TickedId",
                                    value: problemIdCombo.getValue()
                                }));
                                oFileUploader1 = oFileUploader;
                                TArray.CLData0 = checkBox;
                            } else if (indexInner == 1) {
                                TArray.rcaN1 = data[indexInner].Name;
                                TArray.SummaryTF1 = RcaSummaryTF;
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "rcaName",
                                    value: data[indexInner].Name
                                }));
                                console.log('prblmid 2', prblmid);
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "TickedId",
                                    value: prblmid
                                }));
                                
                                oFileUploader2 = oFileUploader;
                                TArray.CLData1 = checkBox;
                            } else if (indexInner == 2) {
                                TArray.rcaN2 = data[indexInner].Name;
                                TArray.SummaryTF2 = RcaSummaryTF;
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "rcaName",
                                    value: data[indexInner].Name
                                }));
                                console.log('prblmid 3', prblmid);
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "TickedId",
                                    value: prblmid
                                }));
                                oFileUploader3 = oFileUploader;
                                TArray.CLData2 = checkBox;
                            } else if (indexInner == 3) {
                                TArray.rcaN3 = data[indexInner].Name;
                                TArray.SummaryTF3 = RcaSummaryTF;
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "rcaName",
                                    value: data[indexInner].Name
                                }));
                                console.log('prblmid 4', prblmid);
                                console.log('prblmid 4 : data[indexInner].Name', data[indexInner].Name);
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "TickedId",
                                    value: prblmid
                                }));
                                oFileUploader4 = oFileUploader;
                                TArray.CLData3 = checkBox;
                            } else if (indexInner == 4) {
                                TArray.rcaN4 = data[indexInner].Name;
                                TArray.SummaryTF4 = RcaSummaryTF;
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "rcaName",
                                    value: data[indexInner].Name
                                }));
                                console.log('prblmid 5', prblmid);
                                oFileUploader.addParameter(new sap.ui.unified.FileUploaderParameter({
                                    name: "TickedId",
                                    value: prblmid
                                }));
                                oFileUploader5 = oFileUploader;
                                TArray.CLData4 = checkBox;
                            }
                            detailsPanel[indexInner] = new sap.ui.commons.Panel({
                                width: "660px"
                            });
                            textpanel = new sap.ui.commons.Panel({
                                width: "660px"
                            });
                            detailsPanel[indexInner].setText(data[indexInner].Name);
                            detailsPanel[indexInner].setTitle(new sap.ui.core.Title({
                                text: data[indexInner].Name
                            }));
                            detailsPanel[indexInner].removeAllContent();
                            detailsPanel[indexInner].addContent(checkListDataItemLayout[indexInner]);
                            console.log('RcaFactorName:', detailsPanel[indexInner]);
                            var serverResponseMLC1 = 'serverResponseMLC1' + data[indexInner].Name;
                            serverResponseMLC1 = new sap.ui.commons.layout.MatrixLayoutCell();
                            serverResponseMLC1.setColSpan(4);
                            serverResponseMLC1.addContent(detailsPanel[indexInner]);
                            rcaFactorModificationLayout.createRow(serverResponseMLC1);
                        } 
                        serverResponseMLC12 = new sap.ui.commons.layout.MatrixLayoutCell();
                        serverResponseMLC12.setColSpan(4);
                        serverResponseMLC12.addContent(ServerResponse);
                        rcaFactorModificationLayout.createRow(serverResponseMLC12);
                    }
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
           
            console.log('In setLayouts investigationArr ', investigationArr);
            console.log('investigationArr.length ', investigationArr.length);
        }

        function stringToBoolean(string) {
            switch (string.toLowerCase()) {
                case "true":
                case "yes":
                case "1":
                    return true;
                case "false":
                case "no":
                case "0":
                case null:
                    return false;
                default:
                    return Boolean(string);
            }
        }

        function createRcaFactor(racName, checklistSelecteddata, RcaSummaryTF, test) {
                console.log('data', racName);
                console.log('chklist', checklistSelecteddata);
                console.log('test arr: ', test.length);
                console.log('TArray.rcaN:', TArray.rcaN);
                
                var createJSONData = {};
                var datasave = {};
                datasave.ProblemId = problemIdCombo.getValue();
                datasave.rcaCheckData = checklistSelecteddata;
                datasave.racName = racName;
                datasave.RcaSummary = RcaSummaryTF;
                
                datasave.schemaName = schemaPackName;
                datasave.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/report_problem/Investigation.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(datasave),
                    dataType: "json",
                    async: false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(response) {
                        console.log("In save success: ", TArray.rcaN);
                        console.log('Before added prblmid in:', prblmid);
                        console.log('Testing in attachments button');
                        oFileUploader1.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/InvestigationUpload.xsjs?schemaName"+schemaPackName+"&cdsName"+cdsName);
                        console.log('Bef ');
                        oFileUploader1.upload();
                        console.log('Affe ');
                        oFileUploader1.setEnabled(false);
                        oFileUploader1.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            ServerResponse.setText(sResponse);
                            oFileUploader1.setValue("");
                            oFileUploader1.setEnabled(true);
                        });
                        oFileUploader2.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/InvestigationUpload.xsjs?schemaName"+schemaPackName+"&cdsName"+cdsName);
                        console.log('Bef oFileUploader2 ');
                        oFileUploader2.upload();
                        console.log('Affe oFileUploader2 ');
                        oFileUploader2.setEnabled(false);
                        oFileUploader2.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            ServerResponse.setText(sResponse);
                            oFileUploader2.setValue("");
                            oFileUploader2.setEnabled(true);
                        });
                        console.log('oFileUploader3', TArray.rcaN2);
                       
                        oFileUploader3.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/InvestigationUpload.xsjs?schemaName"+schemaPackName+"&cdsName"+cdsName);
                        console.log('Bef oFileUploader3');
                        oFileUploader3.upload();
                        console.log('Affe oFileUploader3 ');
                        oFileUploader3.setEnabled(false);
                        oFileUploader3.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            ServerResponse.setText(sResponse);
                            oFileUploader3.setValue("");
                            oFileUploader3.setEnabled(true);
                        });
                        console.log('oFileUploader4', TArray.rcaN3);
                        oFileUploader4.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/InvestigationUpload.xsjs?schemaName"+schemaPackName+"&cdsName"+cdsName);
                        console.log('Bef oFileUploader4');
                        oFileUploader4.upload();
                        console.log('Affe oFileUploader4 ');
                        oFileUploader4.setEnabled(false);
                        oFileUploader4.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            ServerResponse.setText(sResponse);
                            oFileUploader4.setValue("");
                            oFileUploader4.setEnabled(true);
                        });
                        console.log('oFileUploader5', TArray.rcaN4);
                        oFileUploader5.setUploadUrl("/" + schemaPackName + "/xsds/report_problem/InvestigationUpload.xsjs?schemaName"+schemaPackName+"&cdsName"+cdsName);
                        console.log('Bef oFileUploader1');
                        oFileUploader5.upload();
                        console.log('Affe oFileUploader5 ');
                        oFileUploader5.setEnabled(false);
                        oFileUploader5.attachUploadComplete(function(oEvent) {
                            var sResponse = oEvent.getParameter("response");
                            ServerResponse.setText(sResponse);
                            oFileUploader5.setValue("");
                            oFileUploader5.setEnabled(true);
                        });
                        ServerResponse.setText(JSON.stringify(response));
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
                
            }
            //---------------------------------------------------------
        var problemLayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '610px',
            columns: 5,
            widths: ['140px', '270px', '110px', '80px', '10px']
        });
        return rcaFactorModificationLayout;
    }
});