"use client";

import React, { useState } from "react";
import { ListBooks } from "@/const/bookList";
import { CardCalculates } from "../components/card_calculates";
import { Header } from "./components/header";
import Tabledata from "./components/tabledata";
import { openModal, handleClose } from "@/components/ui/modals";
import { Button } from "@/components/ui/buttons";
import {
  TextInput,
  InputCheckbox,
  TextAreaInput,
  InputImage,
} from "@/components/ui/forms";

function MBooks() {
  const [books, setBooks] = useState(ListBooks);

  return (
    <div className="container-fluid">
      <Header
        handleAdd={() =>
          openModal({
            header: "Add New Book",
            size: "xl",
            closable: true,
            message: (
              <div>
                <div className="row">
                  <span>Fill in the details for the new book</span>
                </div>
                <div className="row">
                  <div className="col">
                    <TextInput title="Book Title" required={true} />
                  </div>
                  <div className="col">
                    <TextInput title="Author Name" required={true} />
                  </div>
                  <div className="col">
                    <InputCheckbox
                      title="Type Book"
                      is_switch={true}
                      value="Is Free"
                      required={true}
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col">
                    <TextAreaInput title="Sinopsis" required={true} />
                  </div>
                  <div className="col">
                    <InputImage title="Cover Image" required={true} />
                  </div>
                </div>
                <div className="row">
                  <div className="col-6">
                    <TextAreaInput title="Story" required={true} />
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="d-flex justify-content-center gap-3">
                    <Button variant="secondary" onClick={handleClose}>
                      Cancel
                    </Button>
                    <Button>Submit</Button>
                  </div>
                </div>
              </div>
            ),
          })
        }
      />

      <div className="row">
        <div className="col-md-3">
          <CardCalculates
            title={`Total Books`}
            value={books.length}
            icon={`book`}
          />
        </div>
        <div className="col-md-3">
          <CardCalculates
            title={`Free Book`}
            value={books.filter((b) => !b.is_free).length}
            icon={`grid`}
          />
        </div>
        <div className="col-md-3">
          <CardCalculates
            title={`Subscribe`}
            value={books.filter((b) => b.is_free).length}
            icon={`calendar-event`}
          />
        </div>
        <div className="col-md-3">
          <CardCalculates
            title={`Subscribe`}
            value={books.filter((b) => b.author).length}
            icon={`people`}
          />
        </div>
      </div>

      <Tabledata data={books} />
    </div>
  );
}

export default MBooks;
