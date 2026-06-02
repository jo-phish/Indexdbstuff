(() => {
  
    //import { Tabulator } from 'https://unpkg.com/tabulator-tables@6.4.0/dist/js/tabulator_esm.mjs';

    const repoLinkMutator = (value, data, type, params, component) => {
        const repoLink = data.Link.split("/blob/")[0];
        return repoLink;
    }

    //debugger;
    var table = new Tabulator("#findings-table", {
        data: tabledata,
        height: "80dvh",
        layout: "fitDataStretch",
        responsiveLayout: "collapse",
        responsiveLayoutCollapseStartOpen: false,
        rowHeader: { formatter: "responsiveCollapse", width: 30, minWidth: 30, hozAlign: "center", resizable: false, headerSort: false },
        columns: [
            { title: "RuleID", field: "RuleID" },
            { title: "File", field: "File" },
            { title: "Secret", field: "Secret",
                maxWidth: 500,
                width: 300,
            },
            { title: "Line", field: "Line",
                maxWidth: 500,
                width: 300,
                headerFilter: "input",
                headerFilterFunc: "regex",
                headerFilterPlaceholder: "Regex",
                headerSort: false,
            },
            { title: "Commit", field: "Link",
                formatter: "link",
                formatterParams: {
                    label: "Commit Link",
                    target: "_blank",
                },
            },
            { title: "Repo", field: "Repo",
                mutator: repoLinkMutator,
                formatter: "link",
                formatterParams: {
                    label: "Repo Link",
                    target: "_blank",
                }
            },
            {
                title: "Author", field: "Author",
                maxWidth: 200,
            },
        ],
    });
    console.log(bigdata);
    table.on("tableBuilt", function () {
        table.setData(bigdata);
    });
    console.log(table);

})();


